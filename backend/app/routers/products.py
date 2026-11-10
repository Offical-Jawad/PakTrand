from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.product import Product
from app.models.user import User
from app.schemas.schemas import ProductCreate, ProductOut
from app.routers.deps import get_current_user

router = APIRouter(prefix="/products", tags=["Products"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

@router.get("", response_model=List[ProductOut])
def get_products(
    city: Optional[str] = None,
    category: Optional[str] = None,
    search: Optional[str] = None,
    condition: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    sort: Optional[str] = "newest",
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Product)
    if city and city.lower() != "all":
        query = query.filter(Product.city.ilike(f"%{city}%"))
    if category and category.lower() != "all":
        query = query.filter(Product.category.ilike(f"%{category}%"))
    if condition:
        query = query.filter(Product.condition == condition)
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)
    if search:
        query = query.filter(
            or_(
                Product.name.ilike(f"%{search}%"),
                Product.description.ilike(f"%{search}%"),
                Product.brand.ilike(f"%{search}%")
            )
        )

    if sort == "price_low":
        query = query.order_by(Product.price)
    elif sort == "price_high":
        query = query.order_by(desc(Product.price))
    elif sort == "rating":
        query = query.order_by(desc(Product.rating))
    else:
        query = query.order_by(desc(Product.created_at))

    return query.offset(skip).limit(limit).all()

@router.get("/{id_or_slug}", response_model=ProductOut)
def get_product(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        prod = db.query(Product).filter(Product.id == int(id_or_slug)).first()
    else:
        prod = db.query(Product).filter(Product.slug == id_or_slug).first()
    if not prod:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return prod

@router.post("", response_model=ProductOut)
def create_product(
    prod_in: ProductCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    base_slug = slugify(prod_in.name)
    slug = base_slug
    idx = 1
    while db.query(Product).filter(Product.slug == slug).first():
        slug = f"{base_slug}-{idx}"
        idx += 1

    prod = Product(
        **prod_in.dict(),
        slug=slug,
        seller_id=current_user.id
    )
    db.add(prod)
    db.commit()
    db.refresh(prod)
    return prod
