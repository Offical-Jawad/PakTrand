from typing import List, Optional
import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from app.core.database import get_db
from app.models.job import Job, JobApplication
from app.models.user import User
from app.schemas.schemas import JobCreate, JobOut, JobApplicationCreate
from app.routers.deps import get_current_user

router = APIRouter(prefix="/jobs", tags=["Jobs"])

def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[-\s]+', '-', text)

@router.get("", response_model=List[JobOut])
def get_jobs(
    city: Optional[str] = None,
    category: Optional[str] = None,
    job_type: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    query = db.query(Job).filter(Job.is_active == True)
    if city and city.lower() != "all":
        query = query.filter(Job.city.ilike(f"%{city}%"))
    if category and category.lower() != "all":
        query = query.filter(Job.category.ilike(f"%{category}%"))
    if job_type and job_type.lower() != "all":
        query = query.filter(Job.job_type.ilike(f"%{job_type}%"))
    if search:
        query = query.filter(
            or_(
                Job.title.ilike(f"%{search}%"),
                Job.company_name.ilike(f"%{search}%"),
                Job.description.ilike(f"%{search}%")
            )
        )
    return query.order_by(desc(Job.created_at)).offset(skip).limit(limit).all()

@router.get("/{id_or_slug}", response_model=JobOut)
def get_job(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        job = db.query(Job).filter(Job.id == int(id_or_slug)).first()
    else:
        job = db.query(Job).filter(Job.slug == id_or_slug).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.post("", response_model=JobOut)
def create_job(
    job_in: JobCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    base_slug = slugify(f"{job_in.company_name}-{job_in.title}")
    slug = base_slug
    idx = 1
    while db.query(Job).filter(Job.slug == slug).first():
        slug = f"{base_slug}-{idx}"
        idx += 1

    job = Job(**job_in.dict(), slug=slug)
    db.add(job)
    db.commit()
    db.refresh(job)
    return job

@router.post("/apply")
def apply_for_job(
    app_in: JobApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.id == app_in.job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    app_record = JobApplication(
        job_id=app_in.job_id,
        user_id=current_user.id,
        full_name=app_in.full_name,
        email=app_in.email,
        phone=app_in.phone,
        cover_letter=app_in.cover_letter,
        resume_url=app_in.resume_url
    )
    db.add(app_record)
    db.commit()
    return {"message": "Application submitted successfully"}
