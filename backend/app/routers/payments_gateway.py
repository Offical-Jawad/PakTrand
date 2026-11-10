from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from pydantic import BaseModel

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.marketplace import Order
from app.services.payment_service import payment_service

router = APIRouter(prefix="/payments", tags=["Payments Architecture"])

class InitiatePaymentSchema(BaseModel):
    order_id: int
    provider: str # jazzcash, easypaisa, bank_transfer, card, cod

class VerifyPaymentSchema(BaseModel):
    provider: str
    payload: Dict[str, Any]

@router.get("/methods")
def get_payment_methods():
    """Returns all Pakistani payment methods with enabled status from config."""
    return payment_service.get_available_methods()

@router.post("/initiate")
def initiate_payment(
    data: InitiatePaymentSchema,
    x_idempotency_key: Optional[str] = Header(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == data.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")

    res = payment_service.initiate_order_payment(
        db=db,
        order=order,
        provider_code=data.provider,
        idempotency_key=x_idempotency_key
    )
    return res

@router.post("/verify")
def verify_payment_callback(
    data: VerifyPaymentSchema,
    db: Session = Depends(get_db)
):
    provider = payment_service.get_provider(data.provider)
    if not provider:
        raise HTTPException(status_code=400, detail="Invalid payment provider.")

    verification = provider.verify_payment(data.payload)
    return verification
