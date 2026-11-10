from datetime import datetime, timezone
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.core.database import Base

class BusinessMember(Base):
    __tablename__ = "business_members"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Roles: Owner, Manager, Sales, Support, Marketing, Accountant
    role = Column(String(50), nullable=False, default="Manager")
    
    # Granular permissions: e.g. ["view_orders", "manage_products", "view_analytics", "view_leads", "manage_customers", "view_messages", "manage_reviews"]
    permissions = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    invited_email = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    business = relationship("Business")
    user = relationship("User")

class BusinessClaim(Base):
    __tablename__ = "business_claims"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    claimant_name = Column(String(255), nullable=False)
    claimant_phone = Column(String(50), nullable=False)
    claimant_email = Column(String(255), nullable=False)
    claimant_cnic = Column(String(50), nullable=True)
    business_registration_no = Column(String(100), nullable=True)
    proof_document_url = Column(String(500), nullable=True) # electricity bill, NTN certificate, etc.
    notes = Column(Text, nullable=True)

    # Workflow: Claim Request -> Verification -> Admin Review -> Approved / Rejected -> Business Owner Access
    status = Column(String(50), default="Pending", index=True) # Pending, Verification, Admin Review, Approved, Rejected
    admin_notes = Column(Text, nullable=True)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    reviewed_at = Column(DateTime, nullable=True)

    business = relationship("Business")
    user = relationship("User")
