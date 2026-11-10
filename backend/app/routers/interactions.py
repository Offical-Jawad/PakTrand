from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.core.database import get_db
from app.models.interaction import Review, Favorite, Notification, Lead, Conversation, Message
from app.models.user import User
from app.schemas.schemas import (
    ReviewCreate, ReviewOut, FavoriteCreate, LeadCreate,
    MessageCreate, NotificationOut
)
from app.routers.deps import get_current_user

router = APIRouter(tags=["Interactions"])

# REVIEWS
@router.get("/reviews", response_model=List[ReviewOut])
def get_reviews(item_type: str, item_id: int, db: Session = Depends(get_db)):
    reviews = db.query(Review).filter(
        Review.item_type == item_type,
        Review.item_id == item_id
    ).order_by(desc(Review.created_at)).all()
    
    # attach user_name
    out = []
    for r in reviews:
        item = ReviewOut(
            id=r.id,
            user_id=r.user_id,
            item_type=r.item_type,
            item_id=r.item_id,
            rating=r.rating,
            comment=r.comment,
            image_url=r.image_url,
            created_at=r.created_at,
            user_name=r.user.name if r.user else "Verified User"
        )
        out.append(item)
    return out

@router.post("/reviews", response_model=ReviewOut)
def create_review(
    rev_in: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    review = Review(
        user_id=current_user.id,
        item_type=rev_in.item_type,
        item_id=rev_in.item_id,
        rating=rev_in.rating,
        comment=rev_in.comment,
        image_url=rev_in.image_url
    )
    db.add(review)
    db.commit()
    db.refresh(review)
    return ReviewOut(
        id=review.id,
        user_id=review.user_id,
        item_type=review.item_type,
        item_id=review.item_id,
        rating=review.rating,
        comment=review.comment,
        image_url=review.image_url,
        created_at=review.created_at,
        user_name=current_user.name
    )

# FAVORITES
@router.get("/favorites")
def get_user_favorites(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Favorite).filter(Favorite.user_id == current_user.id).order_by(desc(Favorite.created_at)).all()

@router.post("/favorites")
def toggle_favorite(
    fav_in: FavoriteCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.item_type == fav_in.item_type,
        Favorite.item_id == fav_in.item_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"favorited": False, "message": "Removed from favorites"}
    else:
        fav = Favorite(
            user_id=current_user.id,
            item_type=fav_in.item_type,
            item_id=fav_in.item_id,
            title=fav_in.title,
            image=fav_in.image,
            price=fav_in.price,
            location=fav_in.location
        )
        db.add(fav)
        db.commit()
        return {"favorited": True, "message": "Added to favorites"}

# NOTIFICATIONS
@router.get("/notifications", response_model=List[NotificationOut])
def get_notifications(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Notification).filter(Notification.user_id == current_user.id).order_by(desc(Notification.created_at)).limit(20).all()

# LEADS
@router.post("/leads")
def submit_lead(lead_in: LeadCreate, db: Session = Depends(get_db)):
    lead = Lead(
        business_id=lead_in.business_id,
        customer_name=lead_in.customer_name,
        customer_phone=lead_in.customer_phone,
        customer_email=lead_in.customer_email,
        source=lead_in.source or "Website Contact",
        notes=lead_in.notes
    )
    db.add(lead)
    db.commit()
    return {"message": "Lead received successfully"}

# MESSAGES & CONVERSATIONS
@router.get("/conversations")
def get_conversations(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    convs = db.query(Conversation).filter(
        (Conversation.sender_id == current_user.id) | (Conversation.receiver_id == current_user.id)
    ).order_by(desc(Conversation.updated_at)).all()
    return convs

@router.post("/messages")
def send_message(
    msg_in: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = db.query(Conversation).filter(
        ((Conversation.sender_id == current_user.id) & (Conversation.receiver_id == msg_in.receiver_id)) |
        ((Conversation.sender_id == msg_in.receiver_id) & (Conversation.receiver_id == current_user.id))
    ).first()

    if not conv:
        conv = Conversation(sender_id=current_user.id, receiver_id=msg_in.receiver_id)
        db.add(conv)
        db.commit()
        db.refresh(conv)

    msg = Message(
        conversation_id=conv.id,
        sender_id=current_user.id,
        content=msg_in.content,
        attachment_url=msg_in.attachment_url
    )
    conv.last_message = msg_in.content
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg
