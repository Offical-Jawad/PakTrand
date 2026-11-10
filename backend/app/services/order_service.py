from datetime import datetime, timezone
import uuid
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc
from fastapi import HTTPException

from app.models.marketplace import Order, OrderItem, Invoice, SellerWallet, SellerTransaction, PlatformCommission
from app.models.product import Product
from app.models.business_ops import SystemSetting
from app.models.interaction import Notification
from app.services.payment_service import payment_service

class OrderService:
    def get_commission_rate(self, db: Session, category: Optional[str] = None) -> float:
        """Fetch configurable platform commission rate or default to 5%"""
        setting = db.query(SystemSetting).filter(SystemSetting.key == "platform_commission_pct").first()
        if setting and setting.value:
            try:
                return float(setting.value)
            except ValueError:
                pass
        return 5.0 # 5% default for Pakistan local sellers

    def create_order(
        self,
        db: Session,
        customer_id: int,
        items: List[Dict[str, Any]],
        shipping_data: Dict[str, Any],
        payment_method: str = "Cash on Delivery",
        notes: Optional[str] = None,
        idempotency_key: Optional[str] = None
    ) -> Order:
        """
        Creates an order with atomic stock validation and deduction in a database transaction.
        Supports idempotency to prevent duplicate charges or orders.
        """
        if idempotency_key:
            existing = db.query(Order).filter(Order.idempotency_key == idempotency_key).first()
            if existing:
                return existing

        if not items:
            raise HTTPException(status_code=400, detail="Cannot create an empty order.")

        # Atomic transaction
        try:
            subtotal = 0.0
            primary_seller_id = None
            primary_business_id = None
            order_items_to_create = []

            for item in items:
                prod_id = item.get("product_id")
                qty = int(item.get("quantity", 1))
                if qty <= 0:
                    raise HTTPException(status_code=400, detail="Quantity must be greater than zero.")

                product = db.query(Product).filter(Product.id == prod_id).with_for_update().first()
                if not product:
                    raise HTTPException(status_code=404, detail=f"Product with ID {prod_id} not found.")

                available = product.available_quantity if product.available_quantity is not None else product.stock
                if available < qty:
                    raise HTTPException(
                        status_code=400,
                        detail=f"Insufficient inventory for '{product.name}'. Available: {available}, Requested: {qty}"
                    )

                # Deduct inventory atomically
                if product.available_quantity is not None:
                    product.available_quantity = max(0, product.available_quantity - qty)
                    product.stock_quantity = max(0, (product.stock_quantity or product.stock) - qty)
                product.stock = max(0, product.stock - qty)

                # Update inventory status
                threshold = product.low_stock_threshold or 3
                if product.stock <= 0:
                    product.inventory_status = "Out of Stock"
                    product.is_available = False
                elif product.stock <= threshold:
                    product.inventory_status = "Low Stock"
                else:
                    product.inventory_status = "In Stock"

                item_total = float(product.price) * qty
                subtotal += item_total

                if not primary_seller_id and product.seller_id:
                    primary_seller_id = product.seller_id
                if not primary_business_id and product.business_id:
                    primary_business_id = product.business_id

                order_items_to_create.append({
                    "product_id": product.id,
                    "business_id": product.business_id,
                    "product_name": product.name,
                    "sku": product.sku or f"SKU-{product.id:05d}",
                    "unit_price": product.price,
                    "quantity": qty,
                    "total_price": item_total,
                    "image_url": product.image_url
                })

            delivery_fee = 200.0 if subtotal < 2500 else 0.0 # Free delivery above PKR 2500
            total_amount = subtotal + delivery_fee

            initial_status = "Payment Pending" if payment_method != "Cash on Delivery" else "Processing"
            payment_status = "Pending" if payment_method != "Cash on Delivery" else "Pending"

            order = Order(
                customer_id=customer_id,
                seller_id=primary_seller_id,
                business_id=primary_business_id,
                status=initial_status,
                subtotal=subtotal,
                discount_amount=0.0,
                tax_amount=0.0,
                delivery_fee=delivery_fee,
                total_amount=total_amount,
                payment_method=payment_method,
                payment_status=payment_status,
                idempotency_key=idempotency_key or f"idemp_{uuid.uuid4().hex[:12]}",
                customer_name=shipping_data.get("name", "Valued Customer"),
                customer_email=shipping_data.get("email", "customer@paktrend.pk"),
                customer_phone=shipping_data.get("phone", "03001234567"),
                shipping_address=shipping_data.get("address", "Delivery Address"),
                city=shipping_data.get("city", "Lahore"),
                postal_code=shipping_data.get("postal_code", "54000"),
                notes=notes,
                delivery_method=shipping_data.get("delivery_method", "Standard Courier"),
                delivery_status="Pending",
                tracking_number=f"TRK-{uuid.uuid4().hex[:8].upper()}"
            )
            db.add(order)
            db.flush() # populate order.id

            for item_data in order_items_to_create:
                oi = OrderItem(order_id=order.id, **item_data)
                db.add(oi)

            # Auto-generate Invoice
            invoice = Invoice(
                order_id=order.id,
                seller_id=primary_seller_id,
                customer_id=customer_id,
                subtotal=subtotal,
                tax=0.0,
                delivery_fee=delivery_fee,
                discount=0.0,
                total=total_amount,
                payment_method=payment_method,
                status="Paid" if payment_status == "Paid" else "Issued"
            )
            db.add(invoice)

            # Record Platform Commission
            comm_pct = self.get_commission_rate(db)
            comm_amount = round((subtotal * comm_pct) / 100.0, 2)
            net_seller = round(subtotal - comm_amount, 2)

            if primary_seller_id:
                p_comm = PlatformCommission(
                    order_id=order.id,
                    seller_id=primary_seller_id,
                    gross_amount=subtotal,
                    commission_pct=comm_pct,
                    commission_amount=comm_amount,
                    net_seller_amount=net_seller
                )
                db.add(p_comm)

                # Update or initialize Seller Wallet
                wallet = db.query(SellerWallet).filter(SellerWallet.seller_id == primary_seller_id).first()
                if not wallet:
                    wallet = SellerWallet(
                        seller_id=primary_seller_id,
                        business_id=primary_business_id,
                        total_revenue=0.0,
                        platform_commission=0.0,
                        pending_balance=0.0,
                        available_balance=0.0,
                        withdrawn_amount=0.0
                    )
                    db.add(wallet)
                
                wallet.total_revenue += subtotal
                wallet.platform_commission += comm_amount
                wallet.pending_balance += net_seller

                # Transaction log
                txn = SellerTransaction(
                    seller_id=primary_seller_id,
                    wallet_id=wallet.id,
                    type="credit_order",
                    amount=net_seller,
                    balance_after=wallet.pending_balance + wallet.available_balance,
                    description=f"Revenue credited for Order #{order.order_number} (less {comm_pct}% commission)",
                    reference_id=str(order.id)
                )
                db.add(txn)

            # Customer notification
            notif = Notification(
                user_id=customer_id,
                title="Order Placed Successfully",
                message=f"Your order #{order.order_number} for PKR {total_amount:,.0f} has been placed.",
                type="order",
                link=f"/orders/{order.id}"
            )
            db.add(notif)

            # If seller exists, notify seller
            if primary_seller_id:
                s_notif = Notification(
                    user_id=primary_seller_id,
                    title="New Marketplace Order Received!",
                    message=f"You have a new order #{order.order_number} totaling PKR {subtotal:,.0f}.",
                    type="order",
                    link=f"/seller/orders"
                )
                db.add(s_notif)

            db.commit()
            db.refresh(order)
            return order

        except Exception as e:
            db.rollback()
            raise e

    def update_order_status(self, db: Session, order_id: int, new_status: str, admin_or_seller_id: Optional[int] = None) -> Order:
        order = db.query(Order).filter(Order.id == order_id).first()
        if not order:
            raise HTTPException(status_code=404, detail="Order not found.")

        valid_statuses = [
            "Cart", "Checkout", "Payment Pending", "Payment Confirmed", "Processing",
            "Packed", "Shipped", "Delivered", "Completed", "Cancelled",
            "Refund Requested", "Refunded", "Failed", "Disputed"
        ]
        if new_status not in valid_statuses:
            raise HTTPException(status_code=400, detail=f"Invalid order status '{new_status}'.")

        order.status = new_status
        if new_status in ["Delivered", "Completed"]:
            order.delivery_status = "Delivered"
            # Move pending balance to available balance in seller wallet
            if order.seller_id:
                wallet = db.query(SellerWallet).filter(SellerWallet.seller_id == order.seller_id).first()
                if wallet and wallet.pending_balance > 0:
                    comm_record = db.query(PlatformCommission).filter(PlatformCommission.order_id == order.id).first()
                    net = comm_record.net_seller_amount if comm_record else order.subtotal
                    wallet.pending_balance = max(0.0, wallet.pending_balance - net)
                    wallet.available_balance += net

        elif new_status == "Shipped":
            order.delivery_status = "In Transit"
        elif new_status == "Cancelled":
            # Restock inventory
            for item in order.items:
                if item.product_id:
                    prod = db.query(Product).filter(Product.id == item.product_id).first()
                    if prod:
                        prod.stock += item.quantity
                        if prod.available_quantity is not None:
                            prod.available_quantity += item.quantity
                        prod.is_available = True

        db.commit()
        db.refresh(order)
        return order

order_service = OrderService()
