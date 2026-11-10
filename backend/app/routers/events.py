from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
import uuid

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.event import Event

router = APIRouter(tags=["Events System"])

class EventCreateSchema(BaseModel):
    title: str
    category: str
    city: str
    area: Optional[str] = None
    location_address: str
    description: str
    start_date: str # YYYY-MM-DD
    end_date: Optional[str] = None
    time_str: str
    is_free: bool = True
    ticket_price: Optional[float] = 0.0
    organizer_name: str
    organizer_contact: Optional[str] = None
    organizer_email: Optional[str] = None
    cover_image: Optional[str] = None

@router.get("/events")
def list_events(
    city: Optional[str] = None,
    category: Optional[str] = None,
    is_free: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Event).filter(Event.status == "Published")
    if city and city.lower() != "all":
        query = query.filter(Event.city.ilike(f"%{city}%"))
    if category and category.lower() != "all":
        query = query.filter(Event.category.ilike(f"%{category}%"))
    if is_free is not None:
        query = query.filter(Event.is_free == is_free)

    events = query.order_by(Event.start_date.asc()).all()

    # If database has no events yet, seed realistic premier Pakistani events
    if not events:
        sample_events = [
            Event(
                title="Lahore Tech & AI Expo 2026",
                slug="lahore-tech-ai-expo-2026",
                category="Conferences",
                city="Lahore",
                area="Gulberg III",
                location_address="Expo Centre Lahore, Main Boulevard",
                cover_image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
                description="Pakistan's flagship technology exhibition showcasing cutting-edge AI breakthroughs, software exports, cloud infrastructure, and enterprise networking.",
                start_date="2026-10-15",
                end_date="2026-10-17",
                time_str="10:00 AM - 06:00 PM",
                is_free=True,
                ticket_price=0.0,
                organizer_name="Pakistan IT Board & TechVentures",
                organizer_contact="042-111-222-333",
                organizer_email="info@techexpo.pk",
                attendees_count=450
            ),
            Event(
                title="Karachi Food & Cultural Mela",
                slug="karachi-food-cultural-mela",
                category="Festivals",
                city="Karachi",
                area="Clifton",
                location_address="Beach View Park, Clifton Block 4",
                cover_image="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
                description="Experience the rich authentic flavors of Karachi: aromatic biryani, bun kabab, nihari, live sufi music, and artisanal family stalls.",
                start_date="2026-10-22",
                end_date="2026-10-24",
                time_str="04:00 PM - 11:30 PM",
                is_free=False,
                ticket_price=500.0,
                organizer_name="Sindh Cultural Foundation",
                organizer_contact="021-35800000",
                organizer_email="karachifoodmela@paktrend.pk",
                attendees_count=1200
            ),
            Event(
                title="Islamabad Startup & Investor Summit",
                slug="islamabad-startup-investor-summit",
                category="Business",
                city="Islamabad",
                area="Sector G-5",
                location_address="Serena Hotel Conference Hall, Islamabad",
                cover_image="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
                description="Meet regional venture capitalists, angel investors, and disruptive Pakistani founders solving fintech, agritech, and local e-commerce challenges.",
                start_date="2026-11-05",
                end_date="2026-11-06",
                time_str="09:30 AM - 05:30 PM",
                is_free=False,
                ticket_price=1500.0,
                organizer_name="Pak Startup Alliance",
                organizer_contact="051-9200000",
                organizer_email="summit@investorhub.pk",
                attendees_count=320
            ),
            Event(
                title="Faisalabad Textile & Craft Heritage Fair",
                slug="faisalabad-textile-craft-heritage-fair",
                category="Exhibitions",
                city="Faisalabad",
                area="D Ground",
                location_address="Faisalabad Chamber of Commerce & Industry Hall",
                cover_image="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800",
                description="Showcase of handmade khaddar, jacquard loom creations, regional embroidery, and wholesale B2B business matchmaking.",
                start_date="2026-11-12",
                end_date="2026-11-14",
                time_str="11:00 AM - 08:00 PM",
                is_free=True,
                ticket_price=0.0,
                organizer_name="Textile Guild Faisalabad",
                organizer_contact="041-8765432",
                organizer_email="craftfair@faisalabadtextile.pk",
                attendees_count=680
            )
        ]
        for se in sample_events:
            db.add(se)
        db.commit()
        events = db.query(Event).filter(Event.status == "Published").all()

    return [
        {
            "id": e.id,
            "title": e.title,
            "slug": e.slug,
            "category": e.category,
            "city": e.city,
            "area": e.area,
            "location_address": e.location_address,
            "cover_image": e.cover_image,
            "description": e.description,
            "start_date": e.start_date,
            "end_date": e.end_date,
            "time_str": e.time_str,
            "is_free": e.is_free,
            "ticket_price": e.ticket_price,
            "organizer_name": e.organizer_name,
            "attendees_count": e.attendees_count
        }
        for e in events
    ]

@router.get("/events/{slug_or_id}")
def get_event_detail(slug_or_id: str, db: Session = Depends(get_db)):
    event = None
    if slug_or_id.isdigit():
        event = db.query(Event).filter(Event.id == int(slug_or_id)).first()
    if not event:
        event = db.query(Event).filter(Event.slug == slug_or_id).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found.")

    return {
        "id": event.id,
        "title": event.title,
        "slug": event.slug,
        "category": event.category,
        "city": event.city,
        "area": event.area,
        "location_address": event.location_address,
        "cover_image": event.cover_image,
        "description": event.description,
        "start_date": event.start_date,
        "end_date": event.end_date,
        "time_str": event.time_str,
        "is_free": event.is_free,
        "ticket_price": event.ticket_price,
        "organizer_name": event.organizer_name,
        "organizer_contact": event.organizer_contact,
        "organizer_email": event.organizer_email,
        "attendees_count": event.attendees_count
    }

@router.post("/events")
def create_event(
    payload: EventCreateSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    slug_base = payload.title.lower().replace(" ", "-").replace("&", "and")
    slug = f"{slug_base}-{uuid.uuid4().hex[:5]}"

    event = Event(
        title=payload.title,
        slug=slug,
        category=payload.category,
        city=payload.city,
        area=payload.area,
        location_address=payload.location_address,
        description=payload.description,
        start_date=payload.start_date,
        end_date=payload.end_date,
        time_str=payload.time_str,
        is_free=payload.is_free,
        ticket_price=payload.ticket_price or 0.0,
        organizer_name=payload.organizer_name,
        organizer_contact=payload.organizer_contact,
        organizer_email=payload.organizer_email,
        cover_image=payload.cover_image or "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        status="Published"
    )
    db.add(event)
    db.commit()
    db.refresh(event)

    return {"message": "Event published successfully!", "slug": event.slug, "id": event.id}
