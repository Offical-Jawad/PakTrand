from datetime import datetime, timezone
import uuid
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.core.database import Base

def generate_order_number():
    return f"PKT-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"

def generate_invoice_number():
    return f"INV-{datetime.now().strftime('%Y%m')}-{uuid.uuid4().hex[:6].upper()}"

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_number = Column(String(50), unique=True, index=True, default=generate_order_number)
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=True) # or primary seller
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)

    # Order Lifecycle Statuses:
    # Cart -> Checkout -> Payment Pending -> Payment Confirmed -> Processing -> Packed -> Shipped -> Delivered -> Completed
    # Cancellation / Returns: Cancelled, Refund Requested, Refunded, Failed, Disputed
    status = Column(String(50), default="Payment Pending", index=True)

    subtotal = Column(Float, nullable=False, default=0.0)
    discount_amount = Column(Float, default=0.0)
    tax_amount = Column(Float, default=0.0)
    delivery_fee = Column(Float, default=0.0)
    total_amount = Column(Float, nullable=False, default=0.0)

    # Payment details
    payment_method = Column(String(50), default="Cash on Delivery") # JazzCash, Easypaisa, Bank Transfer, Card, Cash on Delivery
    payment_status = Column(String(50), default="Pending") # Pending, Processing, Paid, Failed, Cancelled, Refunded, Partially Refunded
    idempotency_key = Column(String(100), unique=True, nullable=True, index=True)

    # Customer & Shipping details
    customer_name = Column(String(255), nullable=False)
    customer_email = Column(String(255), nullable=False)
    customer_phone = Column(String(50), nullable=False)
    shipping_address = Column(Text, nullable=False)
    city = Column(String(100), index=True, nullable=False)
    postal_code = Column(String(20), nullable=True)
    notes = Column(Text, nullable=True)

    # Delivery & Tracking
    delivery_method = Column(String(50), default="Standard Courier") # Standard Courier, Express Delivery, Self Pickup
    delivery_status = Column(String(50), default="Pending") # Pending, Assigned, Picked Up, In Transit, Delivered, Failed
    courier_name = Column(String(100), nullable=True) # Leopards, TCS, M&P, Trax, Rider
    tracking_number = Column(String(100), nullable=True)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    customer = relationship("User", foreign_keys=[customer_id])
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    invoices = relationship("Invoice", back_populates="order", cascade="all, delete-orphan")
    disputes = relationship("Dispute", back_populates="order")

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    product_name = Column(String(255), nullable=False)
    sku = Column(String(100), nullable=True)
    unit_price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False, default=1)
    total_price = Column(Float, nullable=False)
    image_url = Column(String(500), nullable=True)

    order = relationship("Order", back_populates="items")
    product = relationship("Product")

class Invoice(Base):
    __tablename__ = "invoices"

    id = Column(Integer, primary_key=True, index=True)
    invoice_number = Column(String(50), unique=True, index=True, default=generate_invoice_number)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    subtotal = Column(Float, nullable=False)
    tax = Column(Float, default=0.0)
    delivery_fee = Column(Float, default=0.0)
    discount = Column(Float, default=0.0)
    total = Column(Float, nullable=False)
    
    payment_method = Column(String(50), nullable=False)
    status = Column(String(50), default="Paid") # Issued, Paid, Cancelled
    invoice_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    order = relationship("Order", back_populates="invoices")

class SellerWallet(Base):
    __tablename__ = "seller_wallets"

    id = Column(Integer, primary_key=True, index=True)
    seller_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    total_revenue = Column(Float, default=0.0)
    platform_commission = Column(Float, default=0.0)
    pending_balance = Column(Float, default=0.0)
    available_balance = Column(Float, default=0.0)
    withdrawn_amount = Column(Float, default=0.0)
    currency = Column(String(10), default="PKR")
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    seller = relationship("User", foreign_keys=[seller_id])
    business = relationship("Business")

class SellerTransaction(Base):
    __tablename__ = "seller_transactions"

    id = Column(Integer, primary_key=True, index=True)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    wallet_id = Column(Integer, ForeignKey("seller_wallets.id"), nullable=True)
    type = Column(String(50), nullable=False) # credit_order, debit_commission, debit_payout, debit_refund
    amount = Column(Float, nullable=False)
    balance_after = Column(Float, default=0.0)
    description = Column(String(255), nullable=False)
    reference_id = Column(String(100), nullable=True) # Order ID or Payout ID
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class PayoutRequest(Base):
    __tablename__ = "payout_requests"

    id = Column(Integer, primary_key=True, index=True)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Float, nullable=False)
    payout_method = Column(String(50), nullable=False) # Bank Transfer, JazzCash, Easypaisa
    account_title = Column(String(100), nullable=False)
    account_number = Column(String(100), nullable=False)
    bank_name = Column(String(100), nullable=True)
    status = Column(String(50), default="Pending") # Pending, Approved, Processing, Completed, Rejected
    admin_remarks = Column(Text, nullable=True)
    requested_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    processed_at = Column(DateTime, nullable=True)

    seller = relationship("User", foreign_keys=[seller_id])

class PlatformCommission(Base):
    __tablename__ = "platform_commissions"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    category = Column(String(100), nullable=True)
    gross_amount = Column(Float, nullable=False)
    commission_pct = Column(Float, nullable=False, default=5.0) # default 5%
    commission_amount = Column(Float, nullable=False)
    net_seller_amount = Column(Float, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
