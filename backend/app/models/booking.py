from datetime import datetime, timezone
import uuid
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.core.database import Base

def generate_booking_number():
    return f"BKG-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    booking_number = Column(String(50), unique=True, index=True, default=generate_booking_number)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=True)
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    customer_name = Column(String(255), nullable=False)
    customer_phone = Column(String(50), nullable=False)
    customer_email = Column(String(255), nullable=True)

    booking_date = Column(String(20), nullable=False) # YYYY-MM-DD
    time_slot = Column(String(30), nullable=False)    # e.g. "10:00 AM - 10:30 AM" or "14:00"

    # Statuses: Pending, Confirmed, Rescheduled, Completed, Cancelled, No Show
    status = Column(String(50), default="Pending", index=True)

    service_name = Column(String(255), nullable=True)
    price = Column(Float, default=0.0)
    payment_status = Column(String(50), default="Pending") # Pending, Paid, PayAtVenue
    notes = Column(Text, nullable=True)
    rescheduled_from = Column(String(50), nullable=True)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    business = relationship("Business")
    service = relationship("Service")
    customer = relationship("User", foreign_keys=[customer_id])

class BusinessSchedule(Base):
    __tablename__ = "business_schedules"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), unique=True, nullable=False)
    
    # Working days e.g. ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    working_days = Column(JSON, default=lambda: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"])
    opening_time = Column(String(10), default="09:00")
    closing_time = Column(String(10), default="19:00")
    break_start = Column(String(10), default="13:00")
    break_end = Column(String(10), default="14:00")
    appointment_duration = Column(Integer, default=30) # minutes
    buffer_time = Column(Integer, default=10) # minutes
    blocked_slots = Column(JSON, default=list) # e.g. [{"date": "2026-10-10", "slot": "10:00 AM"}]

    business = relationship("Business")
