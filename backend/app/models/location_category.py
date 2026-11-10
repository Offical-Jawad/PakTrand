from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from app.core.database import Base

class Province(Base):
    __tablename__ = "provinces"
    id = Column(Integer, primary_key=True, index=True)
    name_en = Column(String(100), unique=True, index=True, nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    code = Column(String(10), nullable=True) # e.g. "PB", "SD", "KP", "BA", "ICT", "AJK", "GB"
    capital = Column(String(100), nullable=True)
    image_url = Column(String(500), nullable=True)
    description_en = Column(Text, nullable=True)
    description_ur = Column(Text, nullable=True)

    divisions = relationship("Division", back_populates="province", cascade="all, delete-orphan")
    cities = relationship("City", back_populates="province_rel")

class Division(Base):
    __tablename__ = "divisions"
    id = Column(Integer, primary_key=True, index=True)
    province_id = Column(Integer, ForeignKey("provinces.id"), nullable=False)
    name_en = Column(String(100), nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), index=True, nullable=False)

    province = relationship("Province", back_populates="divisions")
    districts = relationship("District", back_populates="division", cascade="all, delete-orphan")

class District(Base):
    __tablename__ = "districts"
    id = Column(Integer, primary_key=True, index=True)
    division_id = Column(Integer, ForeignKey("divisions.id"), nullable=True)
    name_en = Column(String(100), nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), index=True, nullable=False)

    division = relationship("Division", back_populates="districts")
    cities = relationship("City", back_populates="district")

class City(Base):
    __tablename__ = "cities"
    id = Column(Integer, primary_key=True, index=True)
    province_id = Column(Integer, ForeignKey("provinces.id"), nullable=True)
    district_id = Column(Integer, ForeignKey("districts.id"), nullable=True)
    name_en = Column(String(100), unique=True, index=True, nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    province = Column(String(100), nullable=False) # textual fallback
    image_url = Column(String(500), nullable=True)
    is_popular = Column(Boolean, default=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    tagline_en = Column(String(200), nullable=True)
    tagline_ur = Column(String(200), nullable=True)

    province_rel = relationship("Province", back_populates="cities")
    district = relationship("District", back_populates="cities")
    areas = relationship("Area", back_populates="city", cascade="all, delete-orphan")

class Area(Base):
    __tablename__ = "areas"
    id = Column(Integer, primary_key=True, index=True)
    city_id = Column(Integer, ForeignKey("cities.id"), nullable=False)
    name_en = Column(String(150), nullable=False)
    name_ur = Column(String(150), nullable=False)
    slug = Column(String(150), nullable=True)
    postal_code = Column(String(20), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    is_popular = Column(Boolean, default=False)

    city = relationship("City", back_populates="areas")

class Category(Base):
    __tablename__ = "categories"
    id = Column(Integer, primary_key=True, index=True)
    name_en = Column(String(100), unique=True, index=True, nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    icon = Column(String(50), default="faBuilding")
    description = Column(Text, nullable=True)
    subcategories = relationship("Subcategory", back_populates="category", cascade="all, delete-orphan")

class Subcategory(Base):
    __tablename__ = "subcategories"
    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    name_en = Column(String(100), nullable=False)
    name_ur = Column(String(100), nullable=False)
    slug = Column(String(100), index=True, nullable=False)
    category = relationship("Category", back_populates="subcategories")
