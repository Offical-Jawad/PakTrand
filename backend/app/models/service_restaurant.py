from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Service(Base):
    __tablename__ = "services"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    provider_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    name = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    category = Column(String(100), index=True, nullable=False) # Electrician, Plumber, Web Developer, AC Technician...
    description = Column(Text, nullable=True)
    price_starts_from = Column(Float, nullable=False)
    experience_years = Column(Integer, default=3)
    city = Column(String(100), index=True, nullable=False)
    area = Column(String(150), nullable=True)
    phone = Column(String(50), nullable=True)
    whatsapp = Column(String(50), nullable=True)
    rating = Column(Float, default=4.9)
    review_count = Column(Integer, default=0)
    image_url = Column(String(500), nullable=True)
    is_available = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    business = relationship("Business", back_populates="services")

class Restaurant(Base):
    __tablename__ = "restaurants"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    name = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    cuisine = Column(String(150), index=True, nullable=False) # Pakistani, Fast Food, BBQ, Continental, Chinese
    city = Column(String(100), index=True, nullable=False)
    area = Column(String(150), nullable=True)
    address = Column(String(500), nullable=True)
    phone = Column(String(50), nullable=True)
    whatsapp = Column(String(50), nullable=True)
    price_level = Column(String(10), default="$$")
    rating = Column(Float, default=4.7)
    review_count = Column(Integer, default=0)
    delivery_available = Column(Boolean, default=True)
    is_open = Column(Boolean, default=True)
    image_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    menu_categories = relationship("RestaurantMenuCategory", back_populates="restaurant", cascade="all, delete-orphan")

class RestaurantMenuCategory(Base):
    __tablename__ = "restaurant_menu_categories"
    id = Column(Integer, primary_key=True, index=True)
    restaurant_id = Column(Integer, ForeignKey("restaurants.id"), nullable=False)
    name = Column(String(100), nullable=False)
    restaurant = relationship("Restaurant", back_populates="menu_categories")
    items = relationship("MenuItem", back_populates="menu_category", cascade="all, delete-orphan")

class MenuItem(Base):
    __tablename__ = "menu_items"
    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("restaurant_menu_categories.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    image_url = Column(String(500), nullable=True)
    is_available = Column(Boolean, default=True)
    menu_category = relationship("RestaurantMenuCategory", back_populates="items")
