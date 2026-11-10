from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.service_restaurant import Service, Restaurant, RestaurantMenuCategory, MenuItem
from app.models.user import User
from app.schemas.schemas import ServiceCreate, ServiceOut, RestaurantCreate, RestaurantOut
from app.routers.deps import get_current_user

router = APIRouter(tags=["Services & Restaurants"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

# SERVICES
@router.get("/services", response_model=List[ServiceOut])
def get_services(
    city: Optional[str] = None,
    category: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Service)
    if city and city.lower() != "all":
        query = query.filter(Service.city.ilike(f"%{city}%"))
    if category and category.lower() != "all":
        query = query.filter(Service.category.ilike(f"%{category}%"))
    if search:
        query = query.filter(
            or_(
                Service.name.ilike(f"%{search}%"),
                Service.description.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Service.rating)).offset(skip).limit(limit).all()

@router.get("/services/{id_or_slug}", response_model=ServiceOut)
def get_service(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        srv = db.query(Service).filter(Service.id == int(id_or_slug)).first()
    else:
        srv = db.query(Service).filter(Service.slug == id_or_slug).first()
    if not srv:
        raise HTTPException(status_code=404, detail="Service not found")
    return srv

@router.post("/services", response_model=ServiceOut)
def create_service(
    srv_in: ServiceCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slug = slugify(srv_in.name)
    srv = Service(**srv_in.dict(), slug=f"{slug}-{current_user.id}", provider_id=current_user.id)
    db.add(srv)
    db.commit()
    db.refresh(srv)
    return srv

# RESTAURANTS
@router.get("/restaurants", response_model=List[RestaurantOut])
def get_restaurants(
    city: Optional[str] = None,
    cuisine: Optional[str] = None,
    delivery: Optional[bool] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Restaurant)
    if city and city.lower() != "all":
        query = query.filter(Restaurant.city.ilike(f"%{city}%"))
    if cuisine and cuisine.lower() != "all":
        query = query.filter(Restaurant.cuisine.ilike(f"%{cuisine}%"))
    if delivery is not None:
        query = query.filter(Restaurant.delivery_available == delivery)
    if search:
        query = query.filter(
            or_(
                Restaurant.name.ilike(f"%{search}%"),
                Restaurant.cuisine.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Restaurant.rating)).offset(skip).limit(limit).all()

@router.get("/restaurants/{id_or_slug}", response_model=RestaurantOut)
def get_restaurant(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        rst = db.query(Restaurant).filter(Restaurant.id == int(id_or_slug)).first()
    else:
        rst = db.query(Restaurant).filter(Restaurant.slug == id_or_slug).first()
    if not rst:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return rst

@router.post("/restaurants", response_model=RestaurantOut)
def create_restaurant(
    rst_in: RestaurantCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slug = slugify(rst_in.name)
    rst = Restaurant(**rst_in.dict(), slug=f"{slug}-{current_user.id}")
    db.add(rst)
    db.commit()
    db.refresh(rst)
    return rst
