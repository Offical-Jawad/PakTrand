from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from pydantic import BaseModel
from datetime import datetime, timezone

from app.core.database import get_db
from app.routers.deps import get_current_user
from app.models.user import User
from app.models.booking import Booking, BusinessSchedule
from app.models.business import Business
from app.services.booking_service import booking_service

router = APIRouter(tags=["Bookings & Appointments"])

class CreateBookingSchema(BaseModel):
    business_id: int
    service_id: Optional[int] = None
    customer_name: str
    customer_phone: str
    customer_email: Optional[str] = None
    booking_date: str # YYYY-MM-DD
    time_slot: str
    service_name: Optional[str] = None
    price: Optional[float] = 0.0
    notes: Optional[str] = None

class RescheduleBookingSchema(BaseModel):
    new_date: str
    new_time_slot: str

class ScheduleConfigSchema(BaseModel):
    working_days: List[str]
    opening_time: str
    closing_time: str
    break_start: str
    break_end: str
    appointment_duration: int
    buffer_time: int

class BlockSlotSchema(BaseModel):
    business_id: int
    date: str
    slot: str

@router.get("/businesses/{business_id}/available-slots")
def get_available_slots(
    business_id: int,
    date: str = Query(..., description="Date formatted as YYYY-MM-DD"),
    db: Session = Depends(get_db)
):
    slots = booking_service.get_available_slots(db, business_id, date)
    return {"business_id": business_id, "date": date, "slots": slots}

@router.post("/bookings")
def book_appointment(
    payload: CreateBookingSchema,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    customer_id = current_user.id if current_user else None
    booking = booking_service.create_booking(
        db=db,
        business_id=payload.business_id,
        booking_data=payload.dict(),
        customer_id=customer_id
    )
    return {
        "message": "Appointment booked successfully!",
        "booking_id": booking.id,
        "booking_number": booking.booking_number,
        "status": booking.status,
        "booking_date": booking.booking_date,
        "time_slot": booking.time_slot
    }

@router.get("/bookings")
def get_user_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookings = db.query(Booking).filter(
        Booking.customer_id == current_user.id
    ).order_by(Booking.created_at.desc()).all()

    return [
        {
            "id": b.id,
            "booking_number": b.booking_number,
            "business_id": b.business_id,
            "business_name": b.business.name if b.business else "Service Provider",
            "business_city": b.business.city if b.business else "Pakistan",
            "service_name": b.service_name or (b.service.name if b.service else "Consultation"),
            "booking_date": b.booking_date,
            "time_slot": b.time_slot,
            "status": b.status,
            "price": b.price,
            "payment_status": b.payment_status,
            "notes": b.notes,
            "created_at": b.created_at.isoformat() if b.created_at else None
        }
        for b in bookings
    ]

@router.get("/bookings/{booking_id}")
def get_booking_detail(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b = db.query(Booking).filter(Booking.id == booking_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found.")

    return {
        "id": b.id,
        "booking_number": b.booking_number,
        "business_id": b.business_id,
        "business_name": b.business.name if b.business else "",
        "business_phone": b.business.phone if b.business else "",
        "business_address": b.business.address if b.business else "",
        "customer_name": b.customer_name,
        "customer_phone": b.customer_phone,
        "customer_email": b.customer_email,
        "booking_date": b.booking_date,
        "time_slot": b.time_slot,
        "status": b.status,
        "service_name": b.service_name,
        "price": b.price,
        "payment_status": b.payment_status,
        "notes": b.notes,
        "created_at": b.created_at.isoformat() if b.created_at else None
    }

@router.put("/bookings/{booking_id}/reschedule")
def reschedule_booking(
    booking_id: int,
    payload: RescheduleBookingSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b = db.query(Booking).filter(Booking.id == booking_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found.")

    # Check conflict
    conflict = db.query(Booking).filter(
        Booking.business_id == b.business_id,
        Booking.booking_date == payload.new_date,
        Booking.time_slot == payload.new_time_slot,
        Booking.status.in_(["Pending", "Confirmed", "Rescheduled"])
    ).first()
    if conflict:
        raise HTTPException(status_code=400, detail="Requested slot is already booked.")

    b.rescheduled_from = f"{b.booking_date} {b.time_slot}"
    b.booking_date = payload.new_date
    b.time_slot = payload.new_time_slot
    b.status = "Rescheduled"
    db.commit()

    return {"message": "Booking rescheduled successfully.", "status": b.status, "date": b.booking_date, "slot": b.time_slot}

@router.put("/bookings/{booking_id}/cancel")
def cancel_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b = db.query(Booking).filter(Booking.id == booking_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found.")

    b.status = "Cancelled"
    db.commit()
    return {"message": "Booking cancelled successfully.", "status": b.status}

# --- BUSINESS OWNER CALENDAR & SCHEDULE ROUTES ---

@router.get("/business-dashboard/schedule/{business_id}")
def get_business_schedule(
    business_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    sched = booking_service.get_or_create_schedule(db, business_id)
    return {
        "business_id": business_id,
        "working_days": sched.working_days,
        "opening_time": sched.opening_time,
        "closing_time": sched.closing_time,
        "break_start": sched.break_start,
        "break_end": sched.break_end,
        "appointment_duration": sched.appointment_duration,
        "buffer_time": sched.buffer_time,
        "blocked_slots": sched.blocked_slots or []
    }

@router.put("/business-dashboard/schedule/{business_id}")
def update_business_schedule(
    business_id: int,
    payload: ScheduleConfigSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    sched = booking_service.get_or_create_schedule(db, business_id)
    sched.working_days = payload.working_days
    sched.opening_time = payload.opening_time
    sched.closing_time = payload.closing_time
    sched.break_start = payload.break_start
    sched.break_end = payload.break_end
    sched.appointment_duration = payload.appointment_duration
    sched.buffer_time = payload.buffer_time
    db.commit()

    return {"message": "Business calendar schedule updated.", "schedule": sched.working_days}

@router.get("/business-dashboard/calendar-bookings/{business_id}")
def get_calendar_bookings(
    business_id: int,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Booking).filter(Booking.business_id == business_id)
    if start_date:
        query = query.filter(Booking.booking_date >= start_date)
    if end_date:
        query = query.filter(Booking.booking_date <= end_date)

    bookings = query.order_by(Booking.booking_date.asc(), Booking.time_slot.asc()).all()

    return [
        {
            "id": b.id,
            "booking_number": b.booking_number,
            "customer_name": b.customer_name,
            "customer_phone": b.customer_phone,
            "service_name": b.service_name or "Service",
            "booking_date": b.booking_date,
            "time_slot": b.time_slot,
            "status": b.status,
            "price": b.price,
            "notes": b.notes
        }
        for b in bookings
    ]

@router.post("/business-dashboard/block-slot")
def block_calendar_slot(
    payload: BlockSlotSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    sched = booking_service.get_or_create_schedule(db, payload.business_id)
    current_blocked = list(sched.blocked_slots or [])
    current_blocked.append({"date": payload.date, "slot": payload.slot})
    sched.blocked_slots = current_blocked
    db.commit()
    return {"message": f"Slot {payload.slot} on {payload.date} is now blocked."}
