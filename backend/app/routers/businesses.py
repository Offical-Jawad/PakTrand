from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.business import Business, BusinessHour, BusinessImage
from app.models.user import User
from app.schemas.schemas import BusinessCreate, BusinessOut
from app.routers.deps import get_current_user

router = APIRouter(prefix="/businesses", tags=["Businesses"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

@router.get("", response_model=List[BusinessOut])
def get_businesses(
    city: Optional[str] = None,
    category_id: Optional[int] = None,
    search: Optional[str] = None,
    is_open: Optional[bool] = None,
    is_verified: Optional[bool] = None,
    sort: Optional[str] = Query("relevant", pattern="^(relevant|highest_rated|most_reviewed|newest)$"),
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Business)
    if city and city.lower() != "all":
        query = query.filter(Business.city.ilike(f"%{city}%"))
    if category_id:
        query = query.filter(Business.category_id == category_id)
    if search:
        query = query.filter(
            or_(
                Business.name.ilike(f"%{search}%"),
                Business.description.ilike(f"%{search}%"),
                Business.area.ilike(f"%{search}%")
            )
        )
    if is_open is not None:
        query = query.filter(Business.is_open == is_open)
    if is_verified is not None:
        query = query.filter(Business.is_verified == is_verified)

    if sort == "highest_rated":
        query = query.order_by(desc(Business.rating))
    elif sort == "most_reviewed":
        query = query.order_by(desc(Business.review_count))
    elif sort == "newest":
        query = query.order_by(desc(Business.created_at))
    else:
        query = query.order_by(desc(Business.is_featured), desc(Business.rating))

    return query.offset(skip).limit(limit).all()

@router.get("/{id_or_slug}", response_model=BusinessOut)
def get_business(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        biz = db.query(Business).filter(Business.id == int(id_or_slug)).first()
    else:
        biz = db.query(Business).filter(Business.slug == id_or_slug).first()
    
    if not biz:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Business not found")
    
    # Increment view count
    biz.view_count += 1
    db.commit()
    db.refresh(biz)
    return biz

@router.post("", response_model=BusinessOut)
def create_business(
    biz_in: BusinessCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    base_slug = slugify(biz_in.name)
    slug = base_slug
    idx = 1
    while db.query(Business).filter(Business.slug == slug).first():
        slug = f"{base_slug}-{idx}"
        idx += 1

    biz_data = biz_in.dict(exclude={"hours"})
    biz = Business(
        **biz_data,
        slug=slug,
        owner_id=current_user.id
    )
    db.add(biz)
    db.commit()
    db.refresh(biz)

    if biz_in.hours:
        for h in biz_in.hours:
            hour_record = BusinessHour(
                business_id=biz.id,
                day=h.day,
                open_time=h.open_time,
                close_time=h.close_time,
                is_closed=h.is_closed
            )
            db.add(hour_record)
        db.commit()
        db.refresh(biz)

    return biz
