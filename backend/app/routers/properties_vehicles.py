from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.property_vehicle import Property, Vehicle
from app.models.user import User
from app.schemas.schemas import PropertyCreate, PropertyOut, VehicleCreate, VehicleOut
from app.routers.deps import get_current_user

router = APIRouter(tags=["Property & Vehicles"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

# PROPERTY
@router.get("/properties", response_model=List[PropertyOut])
def get_properties(
    city: Optional[str] = None,
    purpose: Optional[str] = None, # Sale, Rent
    property_type: Optional[str] = None, # House, Flat, Plot...
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    bedrooms: Optional[int] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Property)
    if city and city.lower() != "all":
        query = query.filter(Property.city.ilike(f"%{city}%"))
    if purpose and purpose.lower() != "all":
        query = query.filter(Property.purpose.ilike(f"%{purpose}%"))
    if property_type and property_type.lower() != "all":
        query = query.filter(Property.property_type.ilike(f"%{property_type}%"))
    if min_price is not None:
        query = query.filter(Property.price >= min_price)
    if max_price is not None:
        query = query.filter(Property.price <= max_price)
    if bedrooms is not None:
        query = query.filter(Property.bedrooms >= bedrooms)
    if search:
        query = query.filter(
            or_(
                Property.title.ilike(f"%{search}%"),
                Property.area.ilike(f"%{search}%"),
                Property.description.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Property.is_featured), desc(Property.created_at)).offset(skip).limit(limit).all()

@router.get("/properties/{id_or_slug}", response_model=PropertyOut)
def get_property(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        prop = db.query(Property).filter(Property.id == int(id_or_slug)).first()
    else:
        prop = db.query(Property).filter(Property.slug == id_or_slug).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop

@router.post("/properties", response_model=PropertyOut)
def create_property(
    prop_in: PropertyCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slug = f"{slugify(prop_in.title)}-{current_user.id}"
    prop = Property(**prop_in.dict(), slug=slug)
    db.add(prop)
    db.commit()
    db.refresh(prop)
    return prop

# VEHICLES
@router.get("/vehicles", response_model=List[VehicleOut])
def get_vehicles(
    city: Optional[str] = None,
    brand: Optional[str] = None,
    vehicle_type: Optional[str] = None,
    transmission: Optional[str] = None,
    fuel_type: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Vehicle)
    if city and city.lower() != "all":
        query = query.filter(Vehicle.city.ilike(f"%{city}%"))
    if brand and brand.lower() != "all":
        query = query.filter(Vehicle.brand.ilike(f"%{brand}%"))
    if vehicle_type and vehicle_type.lower() != "all":
        query = query.filter(Vehicle.vehicle_type.ilike(f"%{vehicle_type}%"))
    if transmission and transmission.lower() != "all":
        query = query.filter(Vehicle.transmission.ilike(f"%{transmission}%"))
    if fuel_type and fuel_type.lower() != "all":
        query = query.filter(Vehicle.fuel_type.ilike(f"%{fuel_type}%"))
    if min_price is not None:
        query = query.filter(Vehicle.price >= min_price)
    if max_price is not None:
        query = query.filter(Vehicle.price <= max_price)
    if search:
        query = query.filter(
            or_(
                Vehicle.title.ilike(f"%{search}%"),
                Vehicle.model.ilike(f"%{search}%"),
                Vehicle.brand.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Vehicle.is_featured), desc(Vehicle.created_at)).offset(skip).limit(limit).all()

@router.get("/vehicles/{id_or_slug}", response_model=VehicleOut)
def get_vehicle(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        veh = db.query(Vehicle).filter(Vehicle.id == int(id_or_slug)).first()
    else:
        veh = db.query(Vehicle).filter(Vehicle.slug == id_or_slug).first()
    if not veh:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return veh

@router.post("/vehicles", response_model=VehicleOut)
def create_vehicle(
    veh_in: VehicleCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slug = f"{slugify(veh_in.title)}-{current_user.id}"
    veh = Vehicle(**veh_in.dict(), slug=slug)
    db.add(veh)
    db.commit()
    db.refresh(veh)
    return veh
