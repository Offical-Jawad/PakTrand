from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime, timezone

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.business import Business
from app.models.team_claim import BusinessMember, BusinessClaim
from app.services.audit_service import audit_service

router = APIRouter(tags=["Team & Business Claim"])

class InviteTeamMemberSchema(BaseModel):
    business_id: int
    email: str
    role: str # Manager, Sales, Support, Marketing, Accountant
    permissions: List[str]

class SubmitClaimSchema(BaseModel):
    business_id: int
    claimant_name: str
    claimant_phone: str
    claimant_email: str
    claimant_cnic: Optional[str] = None
    business_registration_no: Optional[str] = None
    proof_document_url: Optional[str] = None
    notes: Optional[str] = None

class ReviewClaimSchema(BaseModel):
    status: str # Approved, Rejected, Verification
    admin_notes: Optional[str] = None

# --- TEAM ROUTES ---

@router.get("/business-dashboard/team/{business_id}")
def get_team_members(
    business_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    members = db.query(BusinessMember).filter(BusinessMember.business_id == business_id).all()
    return [
        {
            "id": m.id,
            "user_id": m.user_id,
            "email": m.invited_email or (m.user.email if m.user else ""),
            "name": m.user.name if m.user else "Invited Member",
            "role": m.role,
            "permissions": m.permissions or [],
            "is_active": m.is_active,
            "created_at": m.created_at.isoformat() if m.created_at else None
        }
        for m in members
    ]

@router.post("/business-dashboard/team")
def invite_team_member(
    payload: InviteTeamMemberSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    business = db.query(Business).filter(Business.id == payload.business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found.")

    if business.owner_id != current_user.id and current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Only business owner can invite team members.")

    user = db.query(User).filter(User.email == payload.email).first()
    user_id = user.id if user else current_user.id

    member = BusinessMember(
        business_id=payload.business_id,
        user_id=user_id,
        role=payload.role,
        permissions=payload.permissions,
        invited_email=payload.email,
        is_active=True
    )
    db.add(member)
    db.commit()
    db.refresh(member)

    return {"message": f"Member {payload.email} added with role {payload.role}.", "member_id": member.id}

@router.delete("/business-dashboard/team/{member_id}")
def remove_team_member(
    member_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    member = db.query(BusinessMember).filter(BusinessMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found.")

    db.delete(member)
    db.commit()
    return {"message": "Team member access revoked."}

# --- BUSINESS CLAIM SYSTEM ---

@router.post("/businesses/{business_id}/claim")
def submit_business_claim(
    business_id: int,
    payload: SubmitClaimSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    business = db.query(Business).filter(Business.id == business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business listing not found.")

    if business.is_verified and business.owner_id:
        raise HTTPException(
            status_code=400,
            detail="This business has already been verified and claimed by an official owner."
        )

    # Prevent duplicate claims by same user
    existing = db.query(BusinessClaim).filter(
        BusinessClaim.business_id == business_id,
        BusinessClaim.user_id == current_user.id,
        BusinessClaim.status.in_(["Pending", "Verification", "Admin Review"])
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="You already have an active claim under review for this business.")

    claim = BusinessClaim(
        business_id=business_id,
        user_id=current_user.id,
        claimant_name=payload.claimant_name,
        claimant_phone=payload.claimant_phone,
        claimant_email=payload.claimant_email,
        claimant_cnic=payload.claimant_cnic,
        business_registration_no=payload.business_registration_no,
        proof_document_url=payload.proof_document_url,
        notes=payload.notes,
        status="Pending"
    )
    db.add(claim)
    db.commit()
    db.refresh(claim)

    return {
        "message": "Business claim submitted successfully! Admin verification is in progress.",
        "claim_id": claim.id,
        "status": claim.status
    }

@router.get("/admin/claims")
def list_business_claims(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin authorization required.")

    claims = db.query(BusinessClaim).order_by(BusinessClaim.created_at.desc()).all()
    return [
        {
            "id": c.id,
            "business_id": c.business_id,
            "business_name": c.business.name if c.business else "",
            "claimant_name": c.claimant_name,
            "claimant_phone": c.claimant_phone,
            "claimant_email": c.claimant_email,
            "claimant_cnic": c.claimant_cnic,
            "proof_document_url": c.proof_document_url,
            "status": c.status,
            "created_at": c.created_at.isoformat() if c.created_at else None
        }
        for c in claims
    ]

@router.put("/admin/claims/{claim_id}/review")
def review_business_claim(
    claim_id: int,
    payload: ReviewClaimSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin authorization required.")

    claim = db.query(BusinessClaim).filter(BusinessClaim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found.")

    claim.status = payload.status
    claim.admin_notes = payload.admin_notes
    claim.reviewed_at = datetime.now(timezone.utc)

    if payload.status == "Approved":
        business = db.query(Business).filter(Business.id == claim.business_id).first()
        if business:
            business.owner_id = claim.user_id
            business.is_verified = True
            business.verified_badge = "Verified Owner"

    db.commit()

    audit_service.log(
        db=db,
        admin_user_id=current_user.id,
        admin_email=current_user.email,
        action="Business Claim Reviewed",
        module="business_claims",
        record_id=str(claim_id),
        old_value="Pending",
        new_value=payload.status
    )

    return {"message": f"Business claim marked as {payload.status}."}
