from datetime import datetime, timezone
import uuid
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.core.database import Base

def generate_dispute_number():
    return f"DSP-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"

def generate_refund_number():
    return f"RFD-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"

class Dispute(Base):
    __tablename__ = "disputes"

    id = Column(Integer, primary_key=True, index=True)
    dispute_number = Column(String(50), unique=True, index=True, default=generate_dispute_number)
    
    # Types: Order, Payment, Product, Service, Booking, Seller
    dispute_type = Column(String(50), nullable=False)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=True)
    target_id = Column(Integer, nullable=True) # ID of the target product/service/booking
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)

    reason = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    evidence_json = Column(JSON, default=list) # List of image URLs or file attachments
    
    seller_response = Column(Text, nullable=True)
    admin_decision = Column(Text, nullable=True)
    
    # Workflow Statuses: Open -> Under Review -> Seller Response -> Admin Decision -> Resolved
    status = Column(String(50), default="Open", index=True)
    # Resolution Results: Approved, Rejected, Partial Refund, Full Refund
    resolution_result = Column(String(50), nullable=True)
    refund_amount = Column(Float, default=0.0)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    order = relationship("Order", back_populates="disputes")
    customer = relationship("User", foreign_keys=[customer_id])
    seller = relationship("User", foreign_keys=[seller_id])
    business = relationship("Business")

class RefundRequest(Base):
    __tablename__ = "refund_requests"

    id = Column(Integer, primary_key=True, index=True)
    refund_number = Column(String(50), unique=True, index=True, default=generate_refund_number)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    amount = Column(Float, nullable=False)
    reason = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    evidence_json = Column(JSON, default=list) # photos / receipt links
    
    # Workflow: Requested -> Reviewing -> Approved / Rejected -> Processing -> Refunded
    status = Column(String(50), default="Requested", index=True)
    payment_method = Column(String(50), default="Cash on Delivery")
    refund_transaction_id = Column(String(100), nullable=True)
    admin_notes = Column(Text, nullable=True)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    order = relationship("Order")
    customer = relationship("User", foreign_keys=[customer_id])
