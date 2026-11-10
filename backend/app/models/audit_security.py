from datetime import datetime, timezone
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.core.database import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    admin_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    admin_email = Column(String(255), nullable=True)
    action = Column(String(100), nullable=False, index=True) # e.g. "Business Approved", "Review Deleted", "Order Status Updated"
    module = Column(String(100), nullable=False, index=True) # e.g. "businesses", "orders", "users", "reviews"
    record_id = Column(String(100), nullable=True)
    old_value = Column(Text, nullable=True)
    new_value = Column(Text, nullable=True)
    ip_address = Column(String(50), nullable=True)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc), index=True)

class UserSession(Base):
    __tablename__ = "user_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    session_token = Column(String(255), unique=True, index=True, nullable=False)
    device_name = Column(String(100), default="Desktop Browser")
    browser = Column(String(100), default="Chrome")
    approx_location = Column(String(100), default="Pakistan")
    ip_address = Column(String(50), nullable=True)
    is_revoked = Column(Boolean, default=False)
    last_active = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User")

class User2FA(Base):
    __tablename__ = "user_2fa"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    is_enabled = Column(Boolean, default=False)
    method = Column(String(50), default="email_otp") # email_otp, authenticator_app
    secret_key = Column(String(100), nullable=True)
    backup_codes = Column(JSON, default=list)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user = relationship("User")

class PaymentTransaction(Base):
    __tablename__ = "payment_transactions"

    id = Column(Integer, primary_key=True, index=True)
    payment_id = Column(Integer, ForeignKey("payments.id"), nullable=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=True)
    transaction_type = Column(String(50), default="charge") # charge, refund, reversal
    provider = Column(String(50), nullable=False) # jazzcash, easypaisa, bank_transfer, card, cod
    amount = Column(Float, nullable=False)
    status = Column(String(50), default="Pending") # Pending, Success, Failed
    provider_reference = Column(String(100), nullable=True)
    idempotency_key = Column(String(100), unique=True, nullable=True, index=True)
    raw_response = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
