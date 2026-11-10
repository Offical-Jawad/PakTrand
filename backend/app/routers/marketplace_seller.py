from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from pydantic import BaseModel

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.product import Product
from app.models.marketplace import Order, SellerWallet, SellerTransaction, PayoutRequest, PlatformCommission
from app.models.business import Business
from app.models.business_ops import SystemSetting
from app.services.payout_service import payout_service
from app.services.audit_service import audit_service

router = APIRouter(prefix="/seller", tags=["Seller Center"])

class PayoutRequestSchema(BaseModel):
    amount: float
    payout_method: str # Bank Transfer, JazzCash, Easypaisa
    account_title: str
    account_number: str
    bank_name: Optional[str] = None

class InventoryUpdateSchema(BaseModel):
    sku: Optional[str] = None
    stock_quantity: int
    low_stock_threshold: Optional[int] = 3
    inventory_status: Optional[str] = None

class CommissionConfigSchema(BaseModel):
    platform_commission_pct: float

@router.get("/dashboard-stats")
def get_seller_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    seller_id = current_user.id
    wallet = payout_service.get_or_create_wallet(db, seller_id)

    total_products = db.query(Product).filter((Product.seller_id == seller_id) | (Product.seller_id.is_(None))).count()
    seller_orders = db.query(Order).filter((Order.seller_id == seller_id) | (Order.customer_id != seller_id)).all()
    
    total_orders = len(seller_orders)
    pending_orders = sum(1 for o in seller_orders if o.status in ["Payment Pending", "Processing", "Packed", "Shipped"])
    completed_orders = sum(1 for o in seller_orders if o.status in ["Delivered", "Completed"])
    refunded_orders = sum(1 for o in seller_orders if o.status in ["Refunded", "Refund Requested"])
    
    unique_customers = len(set(o.customer_id for o in seller_orders if o.customer_id))

    return {
        "total_sales_pkr": round(wallet.total_revenue, 2),
        "total_orders": total_orders,
        "total_products": total_products,
        "unique_customers": unique_customers,
        "pending_orders": pending_orders,
        "completed_orders": completed_orders,
        "refunds_count": refunded_orders,
        "revenue_pkr": round(wallet.total_revenue, 2),
        "available_balance_pkr": round(wallet.available_balance, 2),
        "pending_balance_pkr": round(wallet.pending_balance, 2),
        "platform_commission_pkr": round(wallet.platform_commission, 2),
        "withdrawn_pkr": round(wallet.withdrawn_amount, 2)
    }

@router.get("/earnings")
def get_seller_earnings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    seller_id = current_user.id
    wallet = payout_service.get_or_create_wallet(db, seller_id)

    transactions = db.query(SellerTransaction).filter(
        SellerTransaction.seller_id == seller_id
    ).order_by(SellerTransaction.created_at.desc()).limit(50).all()

    tx_list = [
        {
            "id": t.id,
            "type": t.type,
            "amount": t.amount,
            "balance_after": t.balance_after,
            "description": t.description,
            "reference_id": t.reference_id,
            "created_at": t.created_at.isoformat() if t.created_at else None
        }
        for t in transactions
    ]

    return {
        "wallet": {
            "total_revenue": round(wallet.total_revenue, 2),
            "platform_commission": round(wallet.platform_commission, 2),
            "pending_balance": round(wallet.pending_balance, 2),
            "available_balance": round(wallet.available_balance, 2),
            "withdrawn_amount": round(wallet.withdrawn_amount, 2),
            "currency": wallet.currency
        },
        "transactions": tx_list
    }

@router.get("/payouts")
def get_seller_payouts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    payouts = db.query(PayoutRequest).filter(
        PayoutRequest.seller_id == current_user.id
    ).order_by(PayoutRequest.requested_at.desc()).all()

    return [
        {
            "id": p.id,
            "amount": p.amount,
            "payout_method": p.payout_method,
            "account_title": p.account_title,
            "account_number": p.account_number,
            "bank_name": p.bank_name,
            "status": p.status,
            "admin_remarks": p.admin_remarks,
            "requested_at": p.requested_at.isoformat() if p.requested_at else None,
            "processed_at": p.processed_at.isoformat() if p.processed_at else None
        }
        for p in payouts
    ]

@router.post("/payouts")
def request_payout(
    payload: PayoutRequestSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    payout = payout_service.request_payout(
        db=db,
        seller_id=current_user.id,
        amount=payload.amount,
        payout_method=payload.payout_method,
        account_title=payload.account_title,
        account_number=payload.account_number,
        bank_name=payload.bank_name
    )
    return {
        "message": "Payout request submitted successfully. It will be reviewed by admin.",
        "payout_id": payout.id,
        "amount": payout.amount,
        "status": payout.status
    }

@router.get("/inventory")
def get_seller_inventory(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    products = db.query(Product).filter(
        (Product.seller_id == current_user.id) | (Product.seller_id.is_(None))
    ).order_by(Product.id.desc()).limit(100).all()

    results = []
    for p in products:
        sku = p.sku or f"SKU-{p.id:05d}"
        stock_qty = p.stock_quantity if p.stock_quantity is not None else p.stock
        reserved = p.reserved_quantity or 0
        avail = p.available_quantity if p.available_quantity is not None else stock_qty
        threshold = p.low_stock_threshold or 3
        
        status = p.inventory_status
        if not status:
            if avail <= 0:
                status = "Out of Stock"
            elif avail <= threshold:
                status = "Low Stock"
            else:
                status = "In Stock"

        results.append({
            "id": p.id,
            "name": p.name,
            "sku": sku,
            "category": p.category,
            "price": p.price,
            "stock_quantity": stock_qty,
            "reserved_quantity": reserved,
            "available_quantity": avail,
            "low_stock_threshold": threshold,
            "inventory_status": status,
            "image_url": p.image_url
        })
    return results

@router.put("/inventory/{product_id}")
def update_product_inventory(
    product_id: int,
    payload: InventoryUpdateSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    product.sku = payload.sku or product.sku or f"SKU-{product.id:05d}"
    product.stock_quantity = payload.stock_quantity
    product.stock = payload.stock_quantity
    product.reserved_quantity = product.reserved_quantity or 0
    product.available_quantity = max(0, payload.stock_quantity - product.reserved_quantity)
    product.low_stock_threshold = payload.low_stock_threshold or 3
    
    if payload.inventory_status:
        product.inventory_status = payload.inventory_status
    else:
        if product.available_quantity <= 0:
            product.inventory_status = "Out of Stock"
            product.is_available = False
        elif product.available_quantity <= product.low_stock_threshold:
            product.inventory_status = "Low Stock"
            product.is_available = True
        else:
            product.inventory_status = "In Stock"
            product.is_available = True

    db.commit()
    db.refresh(product)

    return {
        "message": "Inventory updated successfully.",
        "product_id": product.id,
        "sku": product.sku,
        "stock_quantity": product.stock_quantity,
        "available_quantity": product.available_quantity,
        "inventory_status": product.inventory_status
    }

# --- ADMIN MULTI-VENDOR COMMISSION CONFIG ---

@router.get("/commissions/config")
def get_commission_config(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    setting = db.query(SystemSetting).filter(SystemSetting.key == "platform_commission_pct").first()
    rate = float(setting.value) if setting and setting.value else 5.0
    return {
        "platform_commission_pct": rate,
        "description": "Configurable platform commission deducted on completed marketplace sales."
    }

@router.put("/commissions/config")
def update_commission_config(
    payload: CommissionConfigSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin authorization required.")

    setting = db.query(SystemSetting).filter(SystemSetting.key == "platform_commission_pct").first()
    if not setting:
        setting = SystemSetting(key="platform_commission_pct", value=str(payload.platform_commission_pct), category="marketplace")
        db.add(setting)
    else:
        setting.value = str(payload.platform_commission_pct)
    
    db.commit()
    return {"message": "Commission configuration updated.", "platform_commission_pct": payload.platform_commission_pct}
