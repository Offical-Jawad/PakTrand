from typing import List, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.owner import OwnerProfile, OwnerSocialLink, OwnerMessage, OwnerStatistic, OwnerSetting
from app.models.user import User
from app.models.business import Business
from app.models.service_restaurant import Service, Restaurant
from app.models.product import Product
from app.models.job import Job
from app.models.property_vehicle import Property, Vehicle
from app.models.deal import Deal
from app.models.location_category import City, Province
from app.models.interaction import Lead
from app.models.business_ops import Advertisement
from app.routers.deps import get_current_user

router = APIRouter(prefix="/owner", tags=["Website Owner / Founder System"])

@router.get("/profile")
def get_owner_profile(db: Session = Depends(get_db)):
    profile = db.query(OwnerProfile).first()
    if not profile:
        # Default initialization
        profile = OwnerProfile(
            name="Muhammad Jawad",
            title_en="Founder & Full-Stack Developer",
            title_ur="بانی اور فل اسٹیک ڈویلپر",
            bio_en="Building digital solutions for Pakistan. Passionate about empowering local commerce, businesses, and communities.",
            bio_ur="پاکستان کے لیے ڈیجیٹل حل کی تعمیر۔ مقامی تجارت، کاروباری برادری اور شہریوں کو بااختیار بنانے کا عزم۔",
            vision_en="PakTrend is designed to create a single digital platform where people across Pakistan can discover local businesses, services, products, jobs, deals and opportunities based on their city and location.",
            vision_ur="پاک ٹرینڈ کا مقصد پاکستان کے ہر شہر کے شہریوں کو ایک ایسا مشترکہ پلیٹ فارم مہیا کرنا ہے جہاں وہ اپنے شہر اور محلے کی بنیاد پر کاروبار، سروسز، پراڈکٹس، جابز اور ڈیلز آسانی سے دریافت کر سکیں۔",
            location_en="Lahore / Gujranwala, Pakistan",
            location_ur="لاہور / گوجرانوالہ، پاکستان",
            email="founder@paktrend.pk",
            phone="+92 300 1234567",
            whatsapp="+92 300 1234567",
            website="https://paktrend.pk",
            is_verified=True
        )
        db.add(profile)
        db.commit()
        db.refresh(profile)

    social_links = db.query(OwnerSocialLink).filter(OwnerSocialLink.owner_id == profile.id, OwnerSocialLink.is_active == True).all()
    stats = db.query(OwnerStatistic).order_by(OwnerStatistic.display_order.asc()).all()

    return {
        "id": profile.id,
        "name": profile.name,
        "title_en": profile.title_en,
        "title_ur": profile.title_ur,
        "bio_en": profile.bio_en,
        "bio_ur": profile.bio_ur,
        "vision_en": profile.vision_en,
        "vision_ur": profile.vision_ur,
        "avatar_url": profile.avatar_url,
        "location_en": profile.location_en,
        "location_ur": profile.location_ur,
        "email": profile.email,
        "phone": profile.phone,
        "whatsapp": profile.whatsapp,
        "website": profile.website,
        "is_verified": profile.is_verified,
        "social_links": [{"platform": s.platform, "url": s.url} for s in social_links],
        "statistics": [{"key": st.metric_key, "label_en": st.label_en, "label_ur": st.label_ur, "value": st.value, "icon": st.icon} for st in stats]
    }

@router.put("/profile")
def update_owner_profile(
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    profile = db.query(OwnerProfile).first()
    if not profile:
        profile = OwnerProfile()
        db.add(profile)
    
    for field in ["name", "title_en", "title_ur", "bio_en", "bio_ur", "vision_en", "vision_ur", "avatar_url", "location_en", "location_ur", "email", "phone", "whatsapp", "website", "is_verified"]:
        if field in data:
            setattr(profile, field, data[field])
    
    # Update social links if provided
    if "social_links" in data and isinstance(data["social_links"], list):
        db.query(OwnerSocialLink).filter(OwnerSocialLink.owner_id == profile.id).delete()
        for link in data["social_links"]:
            db.add(OwnerSocialLink(
                owner_id=profile.id,
                platform=link.get("platform"),
                url=link.get("url"),
                is_active=link.get("is_active", True)
            ))
            
    db.commit()
    db.refresh(profile)
    return {"message": "Profile updated successfully", "profile": profile}

@router.get("/statistics")
def get_owner_statistics(db: Session = Depends(get_db)):
    stats = db.query(OwnerStatistic).order_by(OwnerStatistic.display_order.asc()).all()
    if not stats:
        # Dynamic calculation based on DB records
        cities_count = db.query(City).count()
        businesses_count = db.query(Business).count()
        users_count = db.query(User).count()
        services_count = db.query(Service).count()
        
        return [
            {"key": "cities", "label_en": "Cities Covered", "label_ur": "احاطہ شدہ شہر", "value": f"{cities_count}+", "icon": "faLocationDot"},
            {"key": "businesses", "label_en": "Businesses Onboarded", "label_ur": "رجسٹرڈ کاروبار", "value": f"{businesses_count}+", "icon": "faBuilding"},
            {"key": "users", "label_en": "Platform Users", "label_ur": "پلیٹ فارم صارفین", "value": f"{users_count}+", "icon": "faUsers"},
            {"key": "services", "label_en": "Services & Deals", "label_ur": "سروسز اور ڈیلز", "value": f"{services_count}+", "icon": "faBriefcase"}
        ]
    return [{"key": st.metric_key, "label_en": st.label_en, "label_ur": st.label_ur, "value": st.value, "icon": st.icon} for st in stats]

@router.post("/contact")
def send_owner_message(data: dict, db: Session = Depends(get_db)):
    name = data.get("name")
    email = data.get("email")
    phone = data.get("phone")
    subject = data.get("subject", "General Inquiry")
    message = data.get("message")

    if not name or not email or not message:
        raise HTTPException(status_code=400, detail="Name, email, and message are required.")

    msg = OwnerMessage(
        name=name,
        email=email,
        phone=phone,
        subject=subject,
        message=message
    )
    db.add(msg)
    db.commit()
    return {"message": "Your message has been delivered to the founder successfully!", "success": True}

@router.get("/messages")
def list_owner_messages(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    messages = db.query(OwnerMessage).order_by(OwnerMessage.created_at.desc()).all()
    return messages

@router.get("/dashboard")
def get_owner_dashboard_data(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    total_users = db.query(User).count()
    total_businesses = db.query(Business).count()
    total_cities = db.query(City).count()
    total_provinces = db.query(Province).count()
    total_products = db.query(Product).count()
    total_services = db.query(Service).count()
    total_restaurants = db.query(Restaurant).count()
    total_jobs = db.query(Job).count()
    total_properties = db.query(Property).count()
    total_vehicles = db.query(Vehicle).count()
    total_deals = db.query(Deal).count()
    total_leads = db.query(Lead).count()
    total_messages = db.query(OwnerMessage).count()
    active_ads = db.query(Advertisement).filter(Advertisement.status == "active").count()

    total_listings = (
        total_businesses + total_products + total_services +
        total_restaurants + total_jobs + total_properties +
        total_vehicles + total_deals
    )

    return {
        "overview": {
            "total_users": total_users,
            "total_businesses": total_businesses,
            "total_cities": total_cities,
            "total_provinces": total_provinces,
            "total_listings": total_listings,
            "total_leads": total_leads,
            "total_messages": total_messages,
            "active_advertisements": active_ads,
            "estimated_revenue_pkr": 145000
        },
        "breakdown": {
            "businesses": total_businesses,
            "products": total_products,
            "services": total_services,
            "restaurants": total_restaurants,
            "jobs": total_jobs,
            "properties": total_properties,
            "vehicles": total_vehicles,
            "deals": total_deals
        },
        "growth_chart": [
            {"month": "May", "users": 120, "businesses": 30, "revenue": 25000},
            {"month": "Jun", "users": 280, "businesses": 65, "revenue": 55000},
            {"month": "Jul", "users": 490, "businesses": 110, "revenue": 82000},
            {"month": "Aug", "users": 780, "businesses": 175, "revenue": 115000},
            {"month": "Sep", "users": 1150, "businesses": 260, "revenue": 145000}
        ]
    }
