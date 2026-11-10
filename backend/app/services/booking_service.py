from datetime import datetime, timedelta, timezone
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.booking import Booking, BusinessSchedule
from app.models.business import Business
from app.models.service_restaurant import Service
from app.models.interaction import Notification

class BookingService:
    def get_or_create_schedule(self, db: Session, business_id: int) -> BusinessSchedule:
        schedule = db.query(BusinessSchedule).filter(BusinessSchedule.business_id == business_id).first()
        if not schedule:
            schedule = BusinessSchedule(
                business_id=business_id,
                working_days=["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opening_time="09:00",
                closing_time="19:00",
                break_start="13:00",
                break_end="14:00",
                appointment_duration=30,
                buffer_time=10,
                blocked_slots=[]
            )
            db.add(schedule)
            db.commit()
            db.refresh(schedule)
        return schedule

    def get_available_slots(self, db: Session, business_id: int, date_str: str) -> List[Dict[str, Any]]:
        """
        Calculates real-time available slots for a given business on date_str (YYYY-MM-DD).
        Checks working hours, breaks, blocked slots, and existing confirmed bookings.
        """
        schedule = self.get_or_create_schedule(db, business_id)

        # Parse date to check day of week
        try:
            target_date = datetime.strptime(date_str, "%Y-%m-%d")
            day_name = target_date.strftime("%A")
        except ValueError:
            return []

        if day_name not in (schedule.working_days or []):
            return []

        # Generate slots
        duration = schedule.appointment_duration or 30
        buffer = schedule.buffer_time or 10
        step = duration + buffer

        try:
            open_dt = datetime.strptime(f"{date_str} {schedule.opening_time}", "%Y-%m-%d %H:%M")
            close_dt = datetime.strptime(f"{date_str} {schedule.closing_time}", "%Y-%m-%d %H:%M")
            break_s = datetime.strptime(f"{date_str} {schedule.break_start}", "%Y-%m-%d %H:%M")
            break_e = datetime.strptime(f"{date_str} {schedule.break_end}", "%Y-%m-%d %H:%M")
        except Exception:
            open_dt = datetime.strptime(f"{date_str} 09:00", "%Y-%m-%d %H:%M")
            close_dt = datetime.strptime(f"{date_str} 18:00", "%Y-%m-%d %H:%M")
            break_s = datetime.strptime(f"{date_str} 13:00", "%Y-%m-%d %H:%M")
            break_e = datetime.strptime(f"{date_str} 14:00", "%Y-%m-%d %H:%M")

        # Query existing bookings on this date
        existing_bookings = db.query(Booking).filter(
            Booking.business_id == business_id,
            Booking.booking_date == date_str,
            Booking.status.in_(["Pending", "Confirmed", "Rescheduled"])
        ).all()
        booked_times = {b.time_slot for b in existing_bookings}

        # Blocked slots from schedule
        blocked_set = set()
        for b in (schedule.blocked_slots or []):
            if isinstance(b, dict) and b.get("date") == date_str:
                blocked_set.add(b.get("slot"))

        slots = []
        curr = open_dt
        while curr + timedelta(minutes=duration) <= close_dt:
            slot_end = curr + timedelta(minutes=duration)
            slot_str = f"{curr.strftime('%I:%M %p')} - {slot_end.strftime('%I:%M %p')}"

            # Check if within break
            is_break = not (curr >= break_e or slot_end <= break_s)
            is_booked = slot_str in booked_times
            is_blocked = slot_str in blocked_set

            slots.append({
                "time_slot": slot_str,
                "is_available": not (is_break or is_booked or is_blocked),
                "reason": "Break" if is_break else ("Booked" if is_booked else ("Blocked" if is_blocked else "Available"))
            })
            curr += timedelta(minutes=step)

        return slots

    def create_booking(
        self,
        db: Session,
        business_id: int,
        booking_data: Dict[str, Any],
        customer_id: Optional[int] = None
    ) -> Booking:
        date_str = booking_data.get("booking_date")
        time_slot = booking_data.get("time_slot")

        if not date_str or not time_slot:
            raise HTTPException(status_code=400, detail="Booking date and time slot are required.")

        # Concurrency check inside transaction
        existing = db.query(Booking).filter(
            Booking.business_id == business_id,
            Booking.booking_date == date_str,
            Booking.time_slot == time_slot,
            Booking.status.in_(["Pending", "Confirmed", "Rescheduled"])
        ).with_for_update().first()

        if existing:
            raise HTTPException(status_code=400, detail="This time slot has just been reserved by another customer. Please choose another slot.")

        booking = Booking(
            business_id=business_id,
            service_id=booking_data.get("service_id"),
            customer_id=customer_id,
            customer_name=booking_data.get("customer_name", "Customer"),
            customer_phone=booking_data.get("customer_phone", ""),
            customer_email=booking_data.get("customer_email", ""),
            booking_date=date_str,
            time_slot=time_slot,
            service_name=booking_data.get("service_name"),
            price=float(booking_data.get("price", 0.0)),
            notes=booking_data.get("notes"),
            status="Confirmed"
        )
        db.add(booking)

        # Notify business owner
        business = db.query(Business).filter(Business.id == business_id).first()
        if business and business.owner_id:
            notif = Notification(
                user_id=business.owner_id,
                title="New Appointment Booking",
                message=f"New booking received from {booking.customer_name} for {date_str} at {time_slot}.",
                type="booking",
                link="/business-dashboard/calendar"
            )
            db.add(notif)

        db.commit()
        db.refresh(booking)
        return booking

booking_service = BookingService()
