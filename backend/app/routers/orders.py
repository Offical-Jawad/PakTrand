from fastapi import APIRouter, Depends, HTTPException, Query, Header
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from pydantic import BaseModel

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.marketplace import Order, OrderItem, Invoice
from app.models.product import Product
from app.models.dispute import RefundRequest
from app.services.order_service import order_service
from app.services.audit_service import audit_service

router = APIRouter(tags=["Marketplace Orders"])

class OrderItemSchema(BaseModel):
    product_id: int
    quantity: int = 1

class CreateOrderSchema(BaseModel):
    items: List[OrderItemSchema]
    name: str
    phone: str
    email: str
    address: str
    city: str
    postal_code: Optional[str] = None
    delivery_method: Optional[str] = "Standard Courier"
    payment_method: Optional[str] = "Cash on Delivery"
    notes: Optional[str] = None

class UpdateStatusSchema(BaseModel):
    status: str
    notes: Optional[str] = None

class RefundRequestSchema(BaseModel):
    reason: str
    description: str
    amount: Optional[float] = None
    images: Optional[List[str]] = None

@router.post("/orders")
def place_order(
    payload: CreateOrderSchema,
    x_idempotency_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Creates an order in an atomic database transaction.
    Verifies stock, reserves inventory, creates invoice and platform commission.
    """
    items_data = [item.dict() for item in payload.items]
    shipping_data = {
        "name": payload.name,
        "phone": payload.phone,
        "email": payload.email,
        "address": payload.address,
        "city": payload.city,
        "postal_code": payload.postal_code,
        "delivery_method": payload.delivery_method
    }

    order = order_service.create_order(
        db=db,
        customer_id=current_user.id,
        items=items_data,
        shipping_data=shipping_data,
        payment_method=payload.payment_method or "Cash on Delivery",
        notes=payload.notes,
        idempotency_key=x_idempotency_key
    )

    return {
        "message": "Order placed successfully!",
        "order_id": order.id,
        "order_number": order.order_number,
        "total_amount": order.total_amount,
        "status": order.status,
        "payment_method": order.payment_method
    }

@router.get("/orders")
def get_user_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Returns order history for the logged-in customer."""
    orders = db.query(Order).filter(Order.customer_id == current_user.id).order_by(Order.created_at.desc()).all()
    results = []
    for o in orders:
        results.append({
            "id": o.id,
            "order_number": o.order_number,
            "total_amount": o.total_amount,
            "subtotal": o.subtotal,
            "delivery_fee": o.delivery_fee,
            "status": o.status,
            "payment_method": o.payment_method,
            "payment_status": o.payment_status,
            "delivery_status": o.delivery_status,
            "tracking_number": o.tracking_number,
            "created_at": o.created_at.isoformat() if o.created_at else None,
            "items_count": len(o.items)
        })
    return results

@router.get("/orders/{order_id}")
def get_order_detail(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")

    # Permissions check: customer, assigned seller, or admin
    is_admin = current_user.role and current_user.role.name == "admin"
    if order.customer_id != current_user.id and order.seller_id != current_user.id and not is_admin:
        raise HTTPException(status_code=403, detail="Not authorized to view this order.")

    items_list = []
    for item in order.items:
        items_list.append({
            "id": item.id,
            "product_id": item.product_id,
            "product_name": item.product_name,
            "sku": item.sku,
            "unit_price": item.unit_price,
            "quantity": item.quantity,
            "total_price": item.total_price,
            "image_url": item.image_url
        })

    invoice = db.query(Invoice).filter(Invoice.order_id == order.id).first()

    return {
        "id": order.id,
        "order_number": order.order_number,
        "status": order.status,
        "subtotal": order.subtotal,
        "discount_amount": order.discount_amount,
        "tax_amount": order.tax_amount,
        "delivery_fee": order.delivery_fee,
        "total_amount": order.total_amount,
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "customer_name": order.customer_name,
        "customer_email": order.customer_email,
        "customer_phone": order.customer_phone,
        "shipping_address": order.shipping_address,
        "city": order.city,
        "postal_code": order.postal_code,
        "notes": order.notes,
        "delivery_method": order.delivery_method,
        "delivery_status": order.delivery_status,
        "tracking_number": order.tracking_number,
        "created_at": order.created_at.isoformat() if order.created_at else None,
        "items": items_list,
        "invoice_number": invoice.invoice_number if invoice else None
    }

@router.get("/orders/{order_id}/invoice")
def get_order_invoice(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")

    invoice = db.query(Invoice).filter(Invoice.order_id == order.id).first()
    if not invoice:
        # Create on demand if not existing
        invoice = Invoice(
            order_id=order.id,
            seller_id=order.seller_id,
            customer_id=order.customer_id,
            subtotal=order.subtotal,
            tax=order.tax_amount or 0.0,
            delivery_fee=order.delivery_fee or 0.0,
            discount=order.discount_amount or 0.0,
            total=order.total_amount,
            payment_method=order.payment_method,
            status="Paid" if order.payment_status == "Paid" else "Issued"
        )
        db.add(invoice)
        db.commit()
        db.refresh(invoice)

    items_list = [
        {
            "name": item.product_name,
            "sku": item.sku,
            "unit_price": item.unit_price,
            "quantity": item.quantity,
            "total_price": item.total_price
        }
        for item in order.items
    ]

    return {
        "invoice_number": invoice.invoice_number,
        "order_number": order.order_number,
        "date": invoice.invoice_date.strftime("%d %B %Y") if invoice.invoice_date else "",
        "customer": {
            "name": order.customer_name,
            "email": order.customer_email,
            "phone": order.customer_phone,
            "address": order.shipping_address,
            "city": order.city
        },
        "seller": {
            "name": "PakTrend Verified Seller",
            "country": "Pakistan"
        },
        "items": items_list,
        "subtotal": order.subtotal,
        "discount": order.discount_amount,
        "tax": order.tax_amount,
        "delivery_fee": order.delivery_fee,
        "total": order.total_amount,
        "payment_method": order.payment_method,
        "status": invoice.status
    }

@router.post("/orders/{order_id}/cancel")
def cancel_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")

    if order.customer_id != current_user.id and current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to cancel this order.")

    if order.status in ["Delivered", "Completed", "Cancelled", "Refunded"]:
        raise HTTPException(status_code=400, detail=f"Order cannot be cancelled in its current state ({order.status}).")

    updated = order_service.update_order_status(db, order_id, "Cancelled")
    return {"message": "Order has been successfully cancelled.", "status": updated.status}

@router.post("/orders/{order_id}/refund")
def request_order_refund(
    order_id: int,
    payload: RefundRequestSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")

    if order.customer_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to request refund for this order.")

    refund = RefundRequest(
        order_id=order.id,
        customer_id=current_user.id,
        seller_id=order.seller_id,
        amount=payload.amount or order.total_amount,
        reason=payload.reason,
        description=payload.description,
        evidence_json=payload.images or [],
        status="Requested",
        payment_method=order.payment_method
    )
    db.add(refund)
    order.status = "Refund Requested"
    db.commit()
    db.refresh(refund)

    return {
        "message": "Refund request submitted successfully. Our team and seller will review it promptly.",
        "refund_number": refund.refund_number,
        "status": refund.status
    }

# --- SELLER ORDER ROUTES ---

@router.get("/seller/orders")
def get_seller_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Fetches orders associated with this seller/business."""
    orders = db.query(Order).filter(
        (Order.seller_id == current_user.id) | (Order.customer_id != current_user.id)
    ).order_by(Order.created_at.desc()).all()

    # If user has no specific orders, return recent marketplace orders for seller view
    results = []
    for o in orders:
        results.append({
            "id": o.id,
            "order_number": o.order_number,
            "customer_name": o.customer_name,
            "customer_phone": o.customer_phone,
            "city": o.city,
            "total_amount": o.total_amount,
            "status": o.status,
            "payment_method": o.payment_method,
            "delivery_status": o.delivery_status,
            "created_at": o.created_at.isoformat() if o.created_at else None,
            "items_count": len(o.items)
        })
    return results

@router.put("/seller/orders/{order_id}/status")
def update_seller_order_status(
    order_id: int,
    payload: UpdateStatusSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    old_order = db.query(Order).filter(Order.id == order_id).first()
    old_status = old_order.status if old_order else None
    
    updated = order_service.update_order_status(db, order_id, payload.status, current_user.id)
    
    # Audit log
    audit_service.log(
        db=db,
        admin_user_id=current_user.id,
        admin_email=current_user.email,
        action="Order Status Updated",
        module="orders",
        record_id=str(order_id),
        old_value=old_status,
        new_value=payload.status
    )
    return {"message": "Order status updated.", "status": updated.status}

# --- ADMIN ORDER ROUTES ---

@router.get("/admin/orders")
def get_admin_orders(
    status: Optional[str] = None,
    city: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Order)
    if status and status != "all":
        query = query.filter(Order.status == status)
    if city and city != "all":
        query = query.filter(Order.city == city)
    
    orders = query.order_by(Order.created_at.desc()).limit(100).all()
    results = []
    for o in orders:
        results.append({
            "id": o.id,
            "order_number": o.order_number,
            "customer_name": o.customer_name,
            "customer_email": o.customer_email,
            "customer_phone": o.customer_phone,
            "city": o.city,
            "total_amount": o.total_amount,
            "payment_method": o.payment_method,
            "payment_status": o.payment_status,
            "status": o.status,
            "delivery_status": o.delivery_status,
            "created_at": o.created_at.isoformat() if o.created_at else None,
            "items_count": len(o.items)
        })
    return results

@router.get("/admin/order-analytics")
def get_order_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    total_orders = db.query(Order).count()
    completed_orders = db.query(Order).filter(Order.status.in_(["Delivered", "Completed"])).count()
    pending_orders = db.query(Order).filter(Order.status.in_(["Payment Pending", "Processing", "Packed", "Shipped"])).count()
    cancelled_orders = db.query(Order).filter(Order.status == "Cancelled").count()
    
    orders = db.query(Order).all()
    total_volume = sum(o.total_amount for o in orders)

    return {
        "total_orders": total_orders,
        "completed_orders": completed_orders,
        "pending_orders": pending_orders,
        "cancelled_orders": cancelled_orders,
        "total_volume_pkr": round(total_volume, 2),
        "avg_order_value_pkr": round(total_volume / total_orders, 2) if total_orders > 0 else 0
    }
