from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.core.database import get_db
from app.models.location_category import Province, Division, District, City, Area
from app.models.business import Business
from app.models.service_restaurant import Restaurant, Service
from app.models.job import Job
from app.models.property_vehicle import Property, Vehicle
from app.models.deal import Deal
from app.routers.deps import get_current_active_admin
from app.models.user import User
from app.services.live_online_fetcher import get_live_online_city_payload

router = APIRouter(prefix="", tags=["Pakistan Locations"])

@router.get("/provinces")
def get_provinces(db: Session = Depends(get_db)):
    provinces = db.query(Province).all()
    results = []
    for p in provinces:
        cities_count = db.query(City).filter(or_(City.province_id == p.id, City.province == p.name_en)).count()
        results.append({
            "id": p.id,
            "name_en": p.name_en,
            "name_ur": p.name_ur,
            "slug": p.slug,
            "code": p.code,
            "capital": p.capital,
            "image_url": p.image_url,
            "description_en": p.description_en,
            "description_ur": p.description_ur,
            "cities_count": cities_count,
            "divisions": [{"id": d.id, "name_en": d.name_en, "name_ur": d.name_ur, "slug": d.slug} for d in p.divisions]
        })
    return results

@router.get("/provinces/{slug}")
def get_province_by_slug(slug: str, db: Session = Depends(get_db)):
    p = db.query(Province).filter(Province.slug == slug).first()
    if not p:
        raise HTTPException(status_code=404, detail="Province not found")
    
    cities = db.query(City).filter(or_(City.province_id == p.id, City.province == p.name_en)).all()
    return {
        "id": p.id,
        "name_en": p.name_en,
        "name_ur": p.name_ur,
        "slug": p.slug,
        "code": p.code,
        "capital": p.capital,
        "image_url": p.image_url,
        "description_en": p.description_en,
        "description_ur": p.description_ur,
        "divisions": [{"id": d.id, "name_en": d.name_en, "name_ur": d.name_ur, "slug": d.slug} for d in p.divisions],
        "cities": [{
            "id": c.id, "name_en": c.name_en, "name_ur": c.name_ur,
            "slug": c.slug, "image_url": c.image_url, "is_popular": c.is_popular
        } for c in cities]
    }

@router.get("/cities")
def get_cities(
    province: Optional[str] = None,
    popular_only: Optional[bool] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(City)
    if province:
        query = query.filter(or_(City.province.ilike(f"%{province}%")))
    if popular_only is True:
        query = query.filter(City.is_popular == True)
    if search:
        query = query.filter(or_(
            City.name_en.ilike(f"%{search}%"),
            City.name_ur.ilike(f"%{search}%")
        ))
    
    cities = query.all()
    results = []
    for c in cities:
        results.append({
            "id": c.id,
            "name_en": c.name_en,
            "name_ur": c.name_ur,
            "slug": c.slug,
            "province": c.province,
            "image_url": c.image_url,
            "is_popular": c.is_popular,
            "tagline_en": c.tagline_en,
            "tagline_ur": c.tagline_ur,
            "areas_count": len(c.areas)
        })
    return results

@router.get("/cities/{slug}")
def get_city_by_slug(slug: str, db: Session = Depends(get_db)):
    city = db.query(City).filter(City.slug == slug).first()
    if not city:
        # try matching by name_en
        city = db.query(City).filter(City.name_en.ilike(slug)).first()
    if not city:
        raise HTTPException(status_code=404, detail="City not found")

    city_name = city.name_en
    # Count listings in this city
    b_count = db.query(Business).filter(Business.city.ilike(city_name)).count()
    r_count = db.query(Restaurant).filter(Restaurant.city.ilike(city_name)).count()
    s_count = db.query(Service).filter(Service.city.ilike(city_name)).count()
    j_count = db.query(Job).filter(Job.city.ilike(city_name)).count()
    p_count = db.query(Property).filter(Property.city.ilike(city_name)).count()
    v_count = db.query(Vehicle).filter(Vehicle.city.ilike(city_name)).count()
    d_count = db.query(Deal).filter(Deal.city.ilike(city_name)).count()

    # Get sample items for city landing page
    db_biz = db.query(Business).filter(Business.city.ilike(city_name)).limit(6).all()
    db_rest = db.query(Restaurant).filter(Restaurant.city.ilike(city_name)).limit(6).all()
    db_serv = db.query(Service).filter(Service.city.ilike(city_name)).limit(6).all()
    db_jobs = db.query(Job).filter(Job.city.ilike(city_name)).limit(6).all()
    db_prop = db.query(Property).filter(Property.city.ilike(city_name)).limit(6).all()
    db_deal = db.query(Deal).filter(Deal.city.ilike(city_name)).limit(6).all()

    # Fetch fast cached / online real-time data from OpenStreetMap and Wikipedia
    live_online = get_live_online_city_payload(city_name)
    online_places = live_online.get("real_osm_places", [])
    wiki_summary = live_online.get("wiki_summary", "")

    # Clean serialization helper
    def ser_biz(b):
        if isinstance(b, dict):
            return b
        return {
            "id": b.id, "name": b.name, "slug": b.slug, "tagline": b.tagline,
            "category": getattr(getattr(b, 'category', None), 'name', str(getattr(b, 'category', ''))),
            "city": b.city, "area": b.area, "address": b.address, "phone": b.phone, "whatsapp": b.whatsapp,
            "logo": b.logo, "coverImage": b.cover_image or b.logo, "rating": b.rating, "reviewCount": b.review_count,
            "isVerified": b.is_verified, "isOpen": b.is_open, "priceLevel": b.price_level
        }

    def ser_rest(r):
        if isinstance(r, dict):
            return r
        return {
            "id": r.id, "name": r.name, "slug": r.slug, "cuisine": r.cuisine, "city": r.city, "area": r.area,
            "address": r.address, "phone": r.phone, "whatsapp": r.whatsapp, "priceLevel": r.price_level,
            "rating": r.rating, "reviewCount": r.review_count, "isOpen": True, "deliveryAvailable": r.delivery_available,
            "image": getattr(r, 'image', "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"),
            "coverImage": getattr(r, 'cover_image', "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600")
        }

    def ser_serv(s):
        if isinstance(s, dict):
            return s
        return {
            "id": s.id, "name": s.name, "slug": s.slug, "category": s.category, "city": s.city, "area": s.area,
            "phone": s.phone, "whatsapp": s.whatsapp, "priceStartsFrom": getattr(s, 'price_starts_from', 1500),
            "experienceYears": getattr(s, 'experience_years', 5), "rating": s.rating, "reviewCount": s.review_count,
            "isAvailable": getattr(s, 'is_available', True), "isVerified": getattr(s, 'is_verified', True),
            "image": getattr(s, 'image_url', "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"),
            "description": getattr(s, 'description', '')
        }

    def ser_job(j):
        if isinstance(j, dict):
            return j
        return {
            "id": j.id, "title": j.title, "slug": j.slug, "company_name": j.company_name, "category": j.category,
            "city": j.city, "salary_range": j.salary_range, "job_type": j.job_type, "experience_level": j.experience_level,
            "deadline": getattr(j, 'deadline', 'Open')
        }

    def ser_prop(p):
        if isinstance(p, dict):
            return p
        return {
            "id": p.id, "title": p.title, "slug": p.slug, "city": p.city, "area": p.area, "price": p.price,
            "property_type": p.property_type, "size": p.size, "bedrooms": p.bedrooms, "bathrooms": p.bathrooms,
            "image_url": getattr(p, 'image_url', "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600")
        }

    def ser_deal(d):
        if isinstance(d, dict):
            return d
        return {
            "id": d.id, "title": d.title, "slug": d.slug, "city": d.city, "original_price": d.original_price,
            "discounted_price": d.discounted_price, "discount_percentage": d.discount_percentage,
            "coupon_code": d.coupon_code,
            "image_url": getattr(d, 'image_url', "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600")
        }

    # Final populated lists with fallbacks
    final_businesses = [ser_biz(b) for b in db_biz]
    if len(final_businesses) < 3 and live_online.get("live_listings"):
        final_businesses.extend(live_online.get("live_listings"))

    final_restaurants = [ser_rest(r) for r in db_rest]
    if len(final_restaurants) < 2 and live_online.get("restaurants"):
        final_restaurants.extend(live_online.get("restaurants"))

    final_services = [ser_serv(s) for s in db_serv]
    if len(final_services) < 2 and live_online.get("services"):
        final_services.extend(live_online.get("services"))

    final_jobs = [ser_job(j) for j in db_jobs]
    if len(final_jobs) < 2 and live_online.get("jobs"):
        final_jobs.extend(live_online.get("jobs"))

    final_properties = [ser_prop(p) for p in db_prop]
    if len(final_properties) < 2 and live_online.get("properties"):
        final_properties.extend(live_online.get("properties"))

    final_deals = [ser_deal(d) for d in db_deal]
    if len(final_deals) < 1 and live_online.get("deals"):
        final_deals.extend(live_online.get("deals"))

    # Use online areas if DB areas are empty
    db_areas = [{"id": a.id, "name_en": a.name_en, "name_ur": a.name_ur, "postal_code": a.postal_code, "is_popular": a.is_popular} for a in city.areas]
    final_areas = db_areas if db_areas else [{"id": i+1, "name_en": ar, "name_ur": ar, "postal_code": "52000", "is_popular": True} for i, ar in enumerate(live_online.get("areas", []))]

    return {
        "id": city.id,
        "name_en": city.name_en,
        "name_ur": city.name_ur,
        "slug": city.slug,
        "province": city.province,
        "image_url": city.image_url or live_online.get("wiki_image"),
        "is_popular": city.is_popular,
        "tagline_en": city.tagline_en or f"Discover the best of {city.name_en}",
        "tagline_ur": city.tagline_ur or f"{city.name_ur} میں بہترین دریافت کریں",
        "wiki_summary": wiki_summary,
        "is_online_live": True,
        "online_places_count": len(online_places),
        "online_places": online_places,
        "areas": final_areas,
        "stats": {
            "businesses": max(b_count, len(final_businesses)),
            "restaurants": max(r_count, len(final_restaurants)),
            "services": max(s_count, len(final_services)),
            "jobs": max(j_count, len(final_jobs)),
            "properties": max(p_count, len(final_properties)),
            "vehicles": max(v_count, 6),
            "deals": max(d_count, len(final_deals)),
            "total": max(b_count, len(final_businesses)) + max(r_count, len(final_restaurants)) + max(s_count, len(final_services)) + max(j_count, len(final_jobs)) + max(p_count, len(final_properties)) + max(d_count, len(final_deals)) + len(online_places)
        },
        "featured": {
            "businesses": final_businesses,
            "restaurants": final_restaurants,
            "services": final_services,
            "jobs": final_jobs,
            "properties": final_properties,
            "deals": final_deals,
            "online_places": online_places
        }
    }

@router.get("/cities/{slug}/live-online")
def get_city_live_online(slug: str, db: Session = Depends(get_db)):
    city = db.query(City).filter(or_(City.slug == slug, City.name_en.ilike(slug))).first()
    city_name = city.name_en if city else slug.replace("-", " ").title()
    return get_live_online_city_payload(city_name)

@router.get("/cities/{slug}/areas")
def get_city_areas(slug: str, db: Session = Depends(get_db)):
    city = db.query(City).filter(or_(City.slug == slug, City.name_en.ilike(slug))).first()
    if not city:
        raise HTTPException(status_code=404, detail="City not found")
    return [{"id": a.id, "name_en": a.name_en, "name_ur": a.name_ur, "postal_code": a.postal_code, "is_popular": a.is_popular} for a in city.areas]

# Admin endpoints for managing locations
@router.post("/admin/cities")
def admin_create_city(
    data: dict,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_active_admin)
):
    name_en = data.get("name_en")
    name_ur = data.get("name_ur", name_en)
    slug = data.get("slug") or name_en.lower().replace(" ", "-")
    province = data.get("province", "Punjab")
    
    existing = db.query(City).filter(or_(City.name_en == name_en, City.slug == slug)).first()
    if existing:
        raise HTTPException(status_code=400, detail="City already exists")
    
    city = City(
        name_en=name_en,
        name_ur=name_ur,
        slug=slug,
        province=province,
        image_url=data.get("image_url", "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600"),
        is_popular=data.get("is_popular", False),
        tagline_en=data.get("tagline_en"),
        tagline_ur=data.get("tagline_ur")
    )
    db.add(city)
    db.commit()
    db.refresh(city)
    return city

@router.delete("/admin/cities/{city_id}")
def admin_delete_city(
    city_id: int,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_active_admin)
):
    city = db.query(City).filter(City.id == city_id).first()
    if not city:
        raise HTTPException(status_code=404, detail="City not found")
    db.delete(city)
    db.commit()
    return {"message": "City deleted successfully"}
