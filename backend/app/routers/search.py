from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.core.database import get_db
from app.models.business import Business
from app.models.product import Product
from app.models.service_restaurant import Service, Restaurant
from app.models.job import Job
from app.models.property_vehicle import Property, Vehicle
from app.models.deal import Deal
from app.services.ai_search import parse_ai_search_query

router = APIRouter(prefix="/search", tags=["Universal Search"])

@router.get("")
def universal_search(
    q: str = Query("", description="Query in Urdu or English"),
    category: Optional[str] = "all",
    city: Optional[str] = None,
    db: Session = Depends(get_db)
):
    # Parse natural language query (AI-ready)
    ai_parse_result = parse_ai_search_query(q)
    
    # Override query filters if detected by AI
    effective_city = city or ai_parse_result.get("city")
    query_text = q.strip()
    
    results: Dict[str, Any] = {
        "ai_analysis": ai_parse_result,
        "businesses": [],
        "products": [],
        "services": [],
        "restaurants": [],
        "jobs": [],
        "properties": [],
        "vehicles": [],
        "deals": []
    }

    def city_filter(model, base_query):
        if effective_city and effective_city.lower() != "all":
            return base_query.filter(model.city.ilike(f"%{effective_city}%"))
        return base_query

    # 1. Businesses
    if category in ["all", "businesses"]:
        bq = db.query(Business)
        bq = city_filter(Business, bq)
        if query_text:
            bq = bq.filter(or_(Business.name.ilike(f"%{query_text}%"), Business.description.ilike(f"%{query_text}%")))
        results["businesses"] = bq.limit(10).all()

    # 2. Products
    if category in ["all", "products"]:
        pq = db.query(Product)
        pq = city_filter(Product, pq)
        if query_text:
            pq = pq.filter(or_(Product.name.ilike(f"%{query_text}%"), Product.brand.ilike(f"%{query_text}%")))
        results["products"] = pq.limit(10).all()

    # 3. Services
    if category in ["all", "services"]:
        sq = db.query(Service)
        sq = city_filter(Service, sq)
        if query_text:
            sq = sq.filter(or_(Service.name.ilike(f"%{query_text}%"), Service.category.ilike(f"%{query_text}%")))
        results["services"] = sq.limit(10).all()

    # 4. Restaurants
    if category in ["all", "restaurants"]:
        rq = db.query(Restaurant)
        rq = city_filter(Restaurant, rq)
        if query_text:
            rq = rq.filter(or_(Restaurant.name.ilike(f"%{query_text}%"), Restaurant.cuisine.ilike(f"%{query_text}%")))
        results["restaurants"] = rq.limit(10).all()

    # 5. Jobs
    if category in ["all", "jobs"]:
        jq = db.query(Job).filter(Job.is_active == True)
        jq = city_filter(Job, jq)
        if query_text:
            jq = jq.filter(or_(Job.title.ilike(f"%{query_text}%"), Job.company_name.ilike(f"%{query_text}%")))
        results["jobs"] = jq.limit(10).all()

    # 6. Properties
    if category in ["all", "property"]:
        prop_q = db.query(Property)
        prop_q = city_filter(Property, prop_q)
        if query_text:
            prop_q = prop_q.filter(or_(Property.title.ilike(f"%{query_text}%"), Property.area.ilike(f"%{query_text}%")))
        results["properties"] = prop_q.limit(10).all()

    # 7. Vehicles
    if category in ["all", "vehicles"]:
        vq = db.query(Vehicle)
        vq = city_filter(Vehicle, vq)
        if query_text:
            vq = vq.filter(or_(Vehicle.title.ilike(f"%{query_text}%"), Vehicle.brand.ilike(f"%{query_text}%")))
        results["vehicles"] = vq.limit(10).all()

    # 8. Deals
    if category in ["all", "deals"]:
        dq = db.query(Deal).filter(Deal.is_active == True)
        dq = city_filter(Deal, dq)
        if query_text:
            dq = dq.filter(or_(Deal.title.ilike(f"%{query_text}%"), Deal.coupon_code.ilike(f"%{query_text}%")))
        results["deals"] = dq.limit(10).all()

    return results

@router.get("/suggestions")
def get_suggestions(q: str = Query(""), db: Session = Depends(get_db)):
    if not q or len(q.strip()) < 2:
        return {
            "popular": ["Restaurants in Lahore", "Electrician Islamabad", "Apartments Karachi", "Used Cars Rawalpindi", "IT Jobs Remote"],
            "suggestions": []
        }
    query_text = q.strip()
    biz_names = [b.name for b in db.query(Business.name).filter(Business.name.ilike(f"%{query_text}%")).limit(4).all()]
    prod_names = [p.name for p in db.query(Product.name).filter(Product.name.ilike(f"%{query_text}%")).limit(4).all()]
    return {
        "popular": ["DHA Lahore", "Gulberg", "Islamabad F-7", "Karachi Clifton"],
        "suggestions": list(set(biz_names + prod_names))
    }
