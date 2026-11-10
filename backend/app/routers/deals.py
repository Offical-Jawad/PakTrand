from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.deal import Deal
from app.models.user import User
from app.schemas.schemas import DealCreate, DealOut
from app.routers.deps import get_current_user

router = APIRouter(prefix="/deals", tags=["Deals"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

@router.get("", response_model=List[DealOut])
def get_deals(
    city: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Deal).filter(Deal.is_active == True)
    if city and city.lower() != "all":
        query = query.filter(Deal.city.ilike(f"%{city}%"))
    if search:
        query = query.filter(
            or_(
                Deal.title.ilike(f"%{search}%"),
                Deal.description.ilike(f"%{search}%"),
                Deal.coupon_code.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Deal.discount_percentage)).offset(skip).limit(limit).all()

@router.get("/{id_or_slug}", response_model=DealOut)
def get_deal(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        deal = db.query(Deal).filter(Deal.id == int(id_or_slug)).first()
    else:
        deal = db.query(Deal).filter(Deal.slug == id_or_slug).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    return deal

@router.post("", response_model=DealOut)
def create_deal(
    deal_in: DealCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slug = f"{slugify(deal_in.title)}-{current_user.id}"
    deal = Deal(**deal_in.dict(), slug=slug)
    db.add(deal)
    db.commit()
    db.refresh(deal)
    return deal
