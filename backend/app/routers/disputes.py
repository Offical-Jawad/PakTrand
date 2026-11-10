from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime, timezone

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.dispute import Dispute, RefundRequest
from app.models.marketplace import Order
from app.services.audit_service import audit_service

router = APIRouter(tags=["Disputes & Resolution"])

class CreateDisputeSchema(BaseModel):
    dispute_type: str # Order, Payment, Product, Service, Booking, Seller
    order_id: Optional[int] = None
    target_id: Optional[int] = None
    seller_id: Optional[int] = None
    business_id: Optional[int] = None
    reason: str
    description: str
    evidence: Optional[List[str]] = None

class SellerResponseSchema(BaseModel):
    response: str

class ResolveDisputeSchema(BaseModel):
    admin_decision: str
    resolution_result: str # Approved, Rejected, Partial Refund, Full Refund
    refund_amount: Optional[float] = 0.0

@router.post("/disputes")
def open_dispute(
    payload: CreateDisputeSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    seller_id = payload.seller_id
    if payload.order_id and not seller_id:
        order = db.query(Order).filter(Order.id == payload.order_id).first()
        if order:
            seller_id = order.seller_id
            order.status = "Disputed"

    dispute = Dispute(
        dispute_type=payload.dispute_type,
        order_id=payload.order_id,
        target_id=payload.target_id,
        customer_id=current_user.id,
        seller_id=seller_id,
        business_id=payload.business_id,
        reason=payload.reason,
        description=payload.description,
        evidence_json=payload.evidence or [],
        status="Open"
    )
    db.add(dispute)
    db.commit()
    db.refresh(dispute)

    return {
        "message": "Dispute case filed. PakTrend resolution team and seller have been alerted.",
        "dispute_id": dispute.id,
        "dispute_number": dispute.dispute_number,
        "status": dispute.status
    }

@router.get("/disputes")
def get_user_disputes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    is_admin = current_user.role and current_user.role.name == "admin"
    query = db.query(Dispute)
    if not is_admin:
        query = query.filter((Dispute.customer_id == current_user.id) | (Dispute.seller_id == current_user.id))

    disputes = query.order_by(Dispute.created_at.desc()).all()
    return [
        {
            "id": d.id,
            "dispute_number": d.dispute_number,
            "dispute_type": d.dispute_type,
            "order_id": d.order_id,
            "reason": d.reason,
            "description": d.description,
            "status": d.status,
            "resolution_result": d.resolution_result,
            "refund_amount": d.refund_amount,
            "created_at": d.created_at.isoformat() if d.created_at else None
        }
        for d in disputes
    ]

@router.get("/disputes/{dispute_id}")
def get_dispute_detail(
    dispute_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    d = db.query(Dispute).filter(Dispute.id == dispute_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Dispute not found.")

    return {
        "id": d.id,
        "dispute_number": d.dispute_number,
        "dispute_type": d.dispute_type,
        "order_id": d.order_id,
        "customer_id": d.customer_id,
        "seller_id": d.seller_id,
        "reason": d.reason,
        "description": d.description,
        "evidence": d.evidence_json or [],
        "seller_response": d.seller_response,
        "admin_decision": d.admin_decision,
        "status": d.status,
        "resolution_result": d.resolution_result,
        "refund_amount": d.refund_amount,
        "created_at": d.created_at.isoformat() if d.created_at else None,
        "updated_at": d.updated_at.isoformat() if d.updated_at else None
    }

@router.post("/disputes/{dispute_id}/respond")
def seller_respond_to_dispute(
    dispute_id: int,
    payload: SellerResponseSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    d = db.query(Dispute).filter(Dispute.id == dispute_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Dispute not found.")

    d.seller_response = payload.response
    d.status = "Seller Response"
    db.commit()

    return {"message": "Seller response submitted.", "status": d.status}

@router.put("/admin/disputes/{dispute_id}/resolve")
def admin_resolve_dispute(
    dispute_id: int,
    payload: ResolveDisputeSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin authorization required.")

    d = db.query(Dispute).filter(Dispute.id == dispute_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Dispute not found.")

    old_status = d.status
    d.admin_decision = payload.admin_decision
    d.resolution_result = payload.resolution_result
    d.refund_amount = payload.refund_amount or 0.0
    d.status = "Resolved"

    if d.order_id and "Refund" in payload.resolution_result:
        order = db.query(Order).filter(Order.id == d.order_id).first()
        if order:
            order.status = "Refunded"

    db.commit()

    audit_service.log(
        db=db,
        admin_user_id=current_user.id,
        admin_email=current_user.email,
        action="Dispute Resolved",
        module="disputes",
        record_id=str(dispute_id),
        old_value=old_status,
        new_value=f"{payload.resolution_result}: {payload.admin_decision}"
    )

    return {"message": "Dispute resolved successfully.", "resolution": d.resolution_result}
