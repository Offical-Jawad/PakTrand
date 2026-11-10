from datetime import datetime, timezone
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey
)
from sqlalchemy.orm import relationship
from app.core.database import Base

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    category = Column(String(100), index=True, nullable=False) # Conferences, Seminars, Exhibitions, Workshops, Sports, Community, Business, Festivals
    city = Column(String(100), index=True, nullable=False)
    area = Column(String(100), nullable=True)
    location_address = Column(String(500), nullable=False)
    
    cover_image = Column(String(500), nullable=True)
    description = Column(Text, nullable=False)
    
    start_date = Column(String(20), nullable=False) # YYYY-MM-DD
    end_date = Column(String(20), nullable=True)
    time_str = Column(String(50), nullable=False) # e.g. "10:00 AM - 05:00 PM"
    
    is_free = Column(Boolean, default=True)
    ticket_price = Column(Float, default=0.0)
    
    organizer_name = Column(String(255), nullable=False)
    organizer_contact = Column(String(50), nullable=True)
    organizer_email = Column(String(255), nullable=True)
    
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    is_featured = Column(Boolean, default=False)
    status = Column(String(50), default="Published") # Published, Draft, Cancelled
    attendees_count = Column(Integer, default=0)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
