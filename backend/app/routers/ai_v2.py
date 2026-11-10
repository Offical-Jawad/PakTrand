from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from pydantic import BaseModel

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.business import Business
from app.services.ai_service import ai_service

router = APIRouter(prefix="/ai", tags=["AI Engine"])

class ListingGenerateSchema(BaseModel):
    name: str
    category: str
    city: str
    services: Optional[List[str]] = None
    products: Optional[List[str]] = None
    features: Optional[List[str]] = None

class AssistantQuerySchema(BaseModel):
    business_id: int
    query: str

class FraudCheckSchema(BaseModel):
    text: str
    entity_name: Optional[str] = ""

@router.post("/generate-listing")
def generate_listing_content(payload: ListingGenerateSchema):
    """
    Generates SEO title, meta description, detailed description, promotional text, and social caption.
    Output is fully editable by the user before saving.
    """
    generated = ai_service.generate_listing_content(payload.dict())
    return generated

@router.post("/business-assistant")
def ask_business_assistant(
    payload: AssistantQuerySchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    AI Business Assistant:
    Answers performance, marketing, WhatsApp, and improvement inquiries using ONLY authorized business data.
    """
    business = db.query(Business).filter(Business.id == payload.business_id).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found.")

    # Authorization: Owner or Admin
    if business.owner_id != current_user.id and current_user.role and current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Unauthorized: You can only query AI assistant for your own business.")

    result = ai_service.business_assistant_response(db, payload.business_id, payload.query)
    return result

@router.get("/recommendations")
def get_recommendations(
    city: Optional[str] = None,
    category: Optional[str] = None,
    personalization: bool = Query(True, description="Privacy toggle: personalized or general"),
    db: Session = Depends(get_db)
):
    """
    Privacy-respecting AI recommendations based on selected city, category, and popularity.
    """
    recs = ai_service.get_recommendations(db, city=city, category=category)
    return {
        "personalization_active": personalization,
        "recommendations": recs
    }

@router.post("/fraud-check")
def check_fraud_and_spam(payload: FraudCheckSchema):
    """
    Analyzes content for spam / fraud patterns and flags for human admin moderation.
    """
    result = ai_service.check_fraud_and_spam(payload.text, payload.entity_name or "")
    return result
