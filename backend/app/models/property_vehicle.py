from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Property(Base):
    __tablename__ = "properties"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    purpose = Column(String(50), default="Sale") # Sale, Rent
    property_type = Column(String(50), default="House") # House, Flat, Apartment, Plot, Shop, Office
    city = Column(String(100), index=True, nullable=False)
    area = Column(String(150), nullable=True) # e.g. DHA Phase 6, Bahria Town, F-7
    price = Column(Float, nullable=False) # e.g. 25000000
    size = Column(String(50), nullable=False) # e.g. "1 Kanal", "10 Marla", "1200 Sq Ft"
    bedrooms = Column(Integer, default=3)
    bathrooms = Column(Integer, default=3)
    description = Column(Text, nullable=True)
    amenities = Column(Text, nullable=True) # e.g. "Electricity, Gas, Water, Security, Park Facing"
    contact_name = Column(String(100), nullable=True)
    phone = Column(String(50), nullable=True)
    whatsapp = Column(String(50), nullable=True)
    image_url = Column(String(500), nullable=True)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    images = relationship("PropertyImage", back_populates="property", cascade="all, delete-orphan")

class PropertyImage(Base):
    __tablename__ = "property_images"
    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=False)
    image_url = Column(String(500), nullable=False)
    property = relationship("Property", back_populates="images")

class Vehicle(Base):
    __tablename__ = "vehicles"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    vehicle_type = Column(String(50), default="Car") # Car, Bike, Commercial
    brand = Column(String(100), index=True, nullable=False) # Toyota, Honda, Suzuki, Yamaha
    model = Column(String(100), index=True, nullable=False) # Corolla, Civic, Alto, YBR
    year = Column(Integer, nullable=False) # 2022
    price = Column(Float, nullable=False) # 4800000
    mileage = Column(Integer, default=35000) # km
    fuel_type = Column(String(50), default="Petrol") # Petrol, Hybrid, Electric, Diesel
    transmission = Column(String(50), default="Automatic") # Automatic, Manual
    condition = Column(String(50), default="Used") # New, Used
    city = Column(String(100), index=True, nullable=False)
    registered_in = Column(String(100), default="Lahore")
    color = Column(String(50), default="White")
    description = Column(Text, nullable=True)
    seller_name = Column(String(100), nullable=True)
    phone = Column(String(50), nullable=True)
    whatsapp = Column(String(50), nullable=True)
    image_url = Column(String(500), nullable=True)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    images = relationship("VehicleImage", back_populates="vehicle", cascade="all, delete-orphan")

class VehicleImage(Base):
    __tablename__ = "vehicle_images"
    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    image_url = Column(String(500), nullable=False)
    vehicle = relationship("Vehicle", back_populates="images")
