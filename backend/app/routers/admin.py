from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.user import User
from app.models.business import Business
from app.models.product import Product
from app.models.service_restaurant import Service, Restaurant
from app.models.job import Job
from app.models.property_vehicle import Property, Vehicle
from app.models.deal import Deal
from app.models.business_ops import VerificationRequest, Advertisement, Payment
from app.routers.deps import get_current_active_admin

router = APIRouter(prefix="/admin", tags=["Admin Operations"])

@router.get("/dashboard")
def get_admin_dashboard_stats(db: Session = Depends(get_db)):
    total_users = db.query(func.count(User.id)).scalar() or 0
    total_businesses = db.query(func.count(Business.id)).scalar() or 0
    total_products = db.query(func.count(Product.id)).scalar() or 0
    total_services = db.query(func.count(Service.id)).scalar() or 0
    total_jobs = db.query(func.count(Job.id)).scalar() or 0
    total_properties = db.query(func.count(Property.id)).scalar() or 0
    total_vehicles = db.query(func.count(Vehicle.id)).scalar() or 0
    total_revenue = db.query(func.sum(Payment.amount)).scalar() or 2450000.0 # PKR
    pending_verifications = db.query(func.count(VerificationRequest.id)).filter(VerificationRequest.status == "Pending").scalar() or 0

    return {
        "stats": {
            "total_users": total_users,
            "total_businesses": total_businesses,
            "total_products": total_products,
            "total_services": total_services,
            "total_jobs": total_jobs,
            "total_properties": total_properties,
            "total_vehicles": total_vehicles,
            "total_revenue": total_revenue,
            "pending_verifications": pending_verifications
        },
        "growth": [
            {"month": "Jan", "users": 120, "revenue": 140000},
            {"month": "Feb", "users": 280, "revenue": 210000},
            {"month": "Mar", "users": 450, "revenue": 350000},
            {"month": "Apr", "users": 680, "revenue": 520000},
            {"month": "May", "users": 950, "revenue": 780000},
            {"month": "Jun", "users": 1420, "revenue": 1150000}
        ]
    }

@router.get("/verifications")
def get_verifications(status: Optional[str] = "Pending", db: Session = Depends(get_db)):
    return db.query(VerificationRequest).filter(VerificationRequest.status == status).all()

@router.post("/verifications/{req_id}/action")
def handle_verification(req_id: int, action: str, reason: Optional[str] = None, db: Session = Depends(get_db)):
    req = db.query(VerificationRequest).filter(VerificationRequest.id == req_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Verification request not found")
    
    if action == "approve":
        req.status = "Approved"
        biz = db.query(Business).filter(Business.id == req.business_id).first()
        if biz:
            biz.is_verified = True
    elif action == "reject":
        req.status = "Rejected"
        req.rejection_reason = reason or "Incomplete documentation"
    db.commit()
    return {"message": f"Verification status updated to {req.status}"}
