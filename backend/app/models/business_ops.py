from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class SubscriptionPlan(Base):
    __tablename__ = "subscription_plans"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False) # Free, Professional, Premium
    price_monthly = Column(Float, default=0.0)
    price_yearly = Column(Float, default=0.0)
    features = Column(JSON, nullable=True) # list of features
    is_active = Column(Boolean, default=True)

class Subscription(Base):
    __tablename__ = "subscriptions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    plan_name = Column(String(50), nullable=False) # Free, Professional, Premium
    status = Column(String(50), default="Active") # Active, Expired, Cancelled
    started_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    expires_at = Column(DateTime, nullable=True)

    user = relationship("User", back_populates="subscriptions")

class Payment(Base):
    __tablename__ = "payments"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Float, nullable=False)
    currency = Column(String(10), default="PKR")
    payment_method = Column(String(50), nullable=False) # JazzCash, Easypaisa, Bank Transfer, Card, COD
    transaction_id = Column(String(100), unique=True, nullable=False)
    status = Column(String(50), default="Completed") # Completed, Pending, Failed
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class Advertisement(Base):
    __tablename__ = "advertisements"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    title = Column(String(255), nullable=False)
    placement = Column(String(50), default="Home Banner") # Home Banner, City Top, Category Featured, Search Sponsored
    image_url = Column(String(500), nullable=False)
    destination_url = Column(String(500), nullable=True)
    budget = Column(Float, default=5000.0)
    duration_days = Column(Integer, default=7)
    status = Column(String(50), default="Pending") # Pending, Approved, Active, Rejected, Expired
    clicks = Column(Integer, default=0)
    impressions = Column(Integer, default=0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class VerificationRequest(Base):
    __tablename__ = "verification_requests"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    document_type = Column(String(100), default="CNIC / NTN Certificate")
    document_url = Column(String(500), nullable=False)
    status = Column(String(50), default="Pending") # Pending, Approved, Rejected, Changes Requested
    rejection_reason = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class Report(Base):
    __tablename__ = "reports"
    id = Column(Integer, primary_key=True, index=True)
    reported_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    target_type = Column(String(50), nullable=False) # business, review, product, service, user
    target_id = Column(Integer, nullable=False)
    reason = Column(String(255), nullable=False)
    details = Column(Text, nullable=True)
    status = Column(String(50), default="Pending") # Pending, Resolved, Dismissed
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class AnalyticsRecord(Base):
    __tablename__ = "analytics"
    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String(100), nullable=False) # page_view, search, lead_generated, contact_click
    entity_type = Column(String(50), nullable=True)
    entity_id = Column(Integer, nullable=True)
    city = Column(String(100), nullable=True)
    metadata_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class SystemSetting(Base):
    __tablename__ = "settings"
    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(100), unique=True, nullable=False)
    value = Column(Text, nullable=False)
    category = Column(String(50), default="general")
