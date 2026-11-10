from typing import List, Optional, Any
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str
    phone: Optional[str] = None
    city: Optional[str] = None

class UserCreate(UserBase):
    password: str
    role: Optional[str] = "customer" # customer, business_owner, seller, service_provider, agent, admin

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(UserBase):
    id: int
    role_id: int
    is_active: bool
    is_verified: bool
    avatar: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserOut

class TokenPayload(BaseModel):
    sub: Optional[str] = None

# Business Schemas
class BusinessHourSchema(BaseModel):
    day: str
    open_time: str = "09:00 AM"
    close_time: str = "09:00 PM"
    is_closed: bool = False

    class Config:
        from_attributes = True

class BusinessBase(BaseModel):
    name: str
    tagline: Optional[str] = None
    description: Optional[str] = None
    category_id: Optional[int] = None
    city: str
    area: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    logo: Optional[str] = None
    cover_image: Optional[str] = None
    price_level: Optional[str] = "$$"

class BusinessCreate(BusinessBase):
    hours: Optional[List[BusinessHourSchema]] = []

class BusinessOut(BusinessBase):
    id: int
    slug: str
    owner_id: int
    rating: float
    review_count: int
    is_verified: bool
    is_featured: bool
    is_open: bool
    view_count: int
    call_count: int
    whatsapp_clicks: int
    website_clicks: int
    created_at: datetime
    hours: Optional[List[BusinessHourSchema]] = []

    class Config:
        from_attributes = True

# Product Schemas
class ProductBase(BaseModel):
    name: str
    category: str
    brand: Optional[str] = None
    price: float
    original_price: Optional[float] = None
    discount_percent: Optional[int] = 0
    stock: Optional[int] = 10
    condition: Optional[str] = "New"
    description: Optional[str] = None
    specifications: Optional[str] = None
    city: str
    image_url: Optional[str] = None

class ProductCreate(ProductBase):
    business_id: Optional[int] = None

class ProductOut(ProductBase):
    id: int
    slug: str
    business_id: Optional[int] = None
    seller_id: Optional[int] = None
    rating: float
    review_count: int
    is_available: bool
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Service Schemas
class ServiceBase(BaseModel):
    name: str
    category: str
    description: Optional[str] = None
    price_starts_from: float
    experience_years: Optional[int] = 3
    city: str
    area: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    image_url: Optional[str] = None

class ServiceCreate(ServiceBase):
    business_id: Optional[int] = None

class ServiceOut(ServiceBase):
    id: int
    slug: str
    rating: float
    review_count: int
    is_available: bool
    is_verified: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Restaurant Schemas
class MenuItemSchema(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    is_available: bool = True

    class Config:
        from_attributes = True

class MenuCategorySchema(BaseModel):
    name: str
    items: List[MenuItemSchema] = []

    class Config:
        from_attributes = True

class RestaurantBase(BaseModel):
    name: str
    cuisine: str
    city: str
    area: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    price_level: Optional[str] = "$$"
    delivery_available: bool = True
    image_url: Optional[str] = None

class RestaurantCreate(RestaurantBase):
    pass

class RestaurantOut(RestaurantBase):
    id: int
    slug: str
    rating: float
    review_count: int
    is_open: bool
    created_at: datetime
    menu_categories: Optional[List[MenuCategorySchema]] = []

    class Config:
        from_attributes = True

# Job Schemas
class JobBase(BaseModel):
    company_name: str
    title: str
    category: str
    job_type: str = "Full-time"
    city: str
    salary_range: Optional[str] = None
    experience_level: Optional[str] = "1-3 Years"
    description: str
    responsibilities: Optional[str] = None
    requirements: Optional[str] = None
    benefits: Optional[str] = None
    deadline: Optional[str] = None
    company_logo: Optional[str] = None

class JobCreate(JobBase):
    pass

class JobOut(JobBase):
    id: int
    slug: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

class JobApplicationCreate(BaseModel):
    job_id: int
    full_name: str
    email: EmailStr
    phone: str
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None

# Property Schemas
class PropertyBase(BaseModel):
    title: str
    purpose: str = "Sale"
    property_type: str = "House"
    city: str
    area: Optional[str] = None
    price: float
    size: str
    bedrooms: int = 3
    bathrooms: int = 3
    description: Optional[str] = None
    amenities: Optional[str] = None
    contact_name: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    image_url: Optional[str] = None

class PropertyCreate(PropertyBase):
    pass

class PropertyOut(PropertyBase):
    id: int
    slug: str
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Vehicle Schemas
class VehicleBase(BaseModel):
    title: str
    vehicle_type: str = "Car"
    brand: str
    model: str
    year: int
    price: float
    mileage: int = 35000
    fuel_type: str = "Petrol"
    transmission: str = "Automatic"
    condition: str = "Used"
    city: str
    registered_in: Optional[str] = "Lahore"
    color: Optional[str] = "White"
    description: Optional[str] = None
    seller_name: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    image_url: Optional[str] = None

class VehicleCreate(VehicleBase):
    pass

class VehicleOut(VehicleBase):
    id: int
    slug: str
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Deal Schemas
class DealBase(BaseModel):
    title: str
    description: Optional[str] = None
    original_price: float
    discounted_price: float
    discount_percentage: int
    coupon_code: Optional[str] = None
    city: str
    image_url: Optional[str] = None

class DealCreate(DealBase):
    business_id: Optional[int] = None

class DealOut(DealBase):
    id: int
    slug: str
    business_id: Optional[int] = None
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Interaction Schemas
class ReviewCreate(BaseModel):
    item_type: str
    item_id: int
    rating: int = Field(..., ge=1, le=5)
    comment: str
    image_url: Optional[str] = None

class ReviewOut(BaseModel):
    id: int
    user_id: int
    item_type: str
    item_id: int
    rating: int
    comment: str
    image_url: Optional[str] = None
    created_at: datetime
    user_name: Optional[str] = None

    class Config:
        from_attributes = True

class FavoriteCreate(BaseModel):
    item_type: str
    item_id: int
    title: Optional[str] = None
    image: Optional[str] = None
    price: Optional[str] = None
    location: Optional[str] = None

class LeadCreate(BaseModel):
    business_id: int
    customer_name: str
    customer_phone: str
    customer_email: Optional[str] = None
    source: Optional[str] = "Listing Contact"
    notes: Optional[str] = None

class MessageCreate(BaseModel):
    receiver_id: int
    content: str
    attachment_url: Optional[str] = None

class NotificationOut(BaseModel):
    id: int
    title: str
    message: str
    type: str
    link: Optional[str] = None
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True
