from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class Business(Base):
    __tablename__ = "businesses"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    tagline = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    city = Column(String(100), index=True, nullable=False)
    area = Column(String(150), nullable=True)
    address = Column(String(500), nullable=True)
    phone = Column(String(50), nullable=True)
    whatsapp = Column(String(50), nullable=True)
    email = Column(String(150), nullable=True)
    website = Column(String(255), nullable=True)
    logo = Column(String(500), nullable=True)
    cover_image = Column(String(500), nullable=True)
    rating = Column(Float, default=4.5)
    review_count = Column(Integer, default=0)
    is_verified = Column(Boolean, default=False)
    is_featured = Column(Boolean, default=False)
    is_open = Column(Boolean, default=True)
    price_level = Column(String(10), default="$$") # $, $$, $$$, $$$$
    view_count = Column(Integer, default=0)
    call_count = Column(Integer, default=0)
    whatsapp_clicks = Column(Integer, default=0)
    website_clicks = Column(Integer, default=0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="businesses")
    category = relationship("Category")
    images = relationship("BusinessImage", back_populates="business", cascade="all, delete-orphan")
    hours = relationship("BusinessHour", back_populates="business", cascade="all, delete-orphan")
    products = relationship("Product", back_populates="business", cascade="all, delete-orphan")
    services = relationship("Service", back_populates="business", cascade="all, delete-orphan")
    deals = relationship("Deal", back_populates="business", cascade="all, delete-orphan")
    leads = relationship("Lead", back_populates="business", cascade="all, delete-orphan")

class BusinessImage(Base):
    __tablename__ = "business_images"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    image_url = Column(String(500), nullable=False)
    caption = Column(String(255), nullable=True)
    business = relationship("Business", back_populates="images")

class BusinessHour(Base):
    __tablename__ = "business_hours"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    day = Column(String(20), nullable=False) # Monday, Tuesday, ...
    open_time = Column(String(20), default="09:00 AM")
    close_time = Column(String(20), default="09:00 PM")
    is_closed = Column(Boolean, default=False)
    business = relationship("Business", back_populates="hours")
