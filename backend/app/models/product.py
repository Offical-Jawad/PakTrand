from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=True)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    name = Column(String(255), index=True, nullable=False)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    category = Column(String(100), index=True, nullable=False)
    brand = Column(String(100), nullable=True)
    price = Column(Float, nullable=False)
    original_price = Column(Float, nullable=True)
    discount_percent = Column(Integer, default=0)
    stock = Column(Integer, default=10)
    sku = Column(String(100), unique=True, nullable=True, index=True)
    stock_quantity = Column(Integer, default=10)
    reserved_quantity = Column(Integer, default=0)
    available_quantity = Column(Integer, default=10)
    low_stock_threshold = Column(Integer, default=3)
    inventory_status = Column(String(50), default="In Stock") # In Stock, Low Stock, Out of Stock, Backorder
    condition = Column(String(50), default="New") # New, Refurbished, Used
    description = Column(Text, nullable=True)
    specifications = Column(Text, nullable=True) # JSON or markdown string
    city = Column(String(100), index=True, nullable=False)
    rating = Column(Float, default=4.8)
    review_count = Column(Integer, default=0)
    image_url = Column(String(500), nullable=True)
    is_available = Column(Boolean, default=True)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    business = relationship("Business", back_populates="products")
    images = relationship("ProductImage", back_populates="product", cascade="all, delete-orphan")

class ProductImage(Base):
    __tablename__ = "product_images"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    image_url = Column(String(500), nullable=False)
    product = relationship("Product", back_populates="images")
