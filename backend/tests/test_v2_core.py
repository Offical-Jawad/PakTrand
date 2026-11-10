import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.core.database import SessionLocal
from app.models.product import Product
from app.models.marketplace import Order
from app.services.payment_service import payment_service
from app.services.ai_service import ai_service
from app.services.booking_service import booking_service

client = TestClient(app)

def test_health_check():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_api_versioning_and_root():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["platform"] == "PakTrend V2"
    assert data["version"] == "2.0.0"

def test_payment_methods_listing():
    response = client.get("/api/v1/payments/methods")
    assert response.status_code == 200
    methods = response.json()
    assert isinstance(methods, list)
    codes = [m["code"] for m in methods]
    assert "jazzcash" in codes
    assert "easypaisa" in codes
    assert "bank_transfer" in codes
    assert "cod" in codes

def test_ai_listing_generator():
    payload = {
        "name": "Al-Karam Lawn Boutique",
        "category": "Fashion & Apparel",
        "city": "Faisalabad",
        "services": ["Stitching", "Custom Embroidery"],
        "features": ["100% Pure Egyptian Cotton", "Fast Delivery"]
    }
    response = client.post("/api/v1/ai/generate-listing", json=payload)
    assert response.status_code == 200
    res = response.json()
    assert "seo_title" in res
    assert "Faisalabad" in res["seo_title"]
    assert "meta_description" in res
    assert "social_caption" in res

def test_ai_fraud_spam_detection():
    payload = {
        "text": "FREE MONEY GUARANTEED 1000% LOTTERY CLICK HERE TO CLAIM CASH http://spam1.com http://spam2.com http://spam3.com http://spam4.com",
        "entity_name": "Spam Vendor"
    }
    response = client.post("/api/v1/ai/fraud-check", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["is_flagged"] is True
    assert data["requires_admin_review"] is True

def test_events_listing():
    response = client.get("/api/v1/events")
    assert response.status_code == 200
    events = response.json()
    assert isinstance(events, list)
    assert len(events) >= 1

def test_programmatic_seo_endpoint():
    response = client.get("/api/v1/seo/category-city/businesses/gujranwala")
    assert response.status_code == 200
    data = response.json()
    assert "seo_title" in data
    assert "Gujranwala" in data["city"]

def test_city_hub_real_statistics():
    response = client.get("/api/v1/city-hub/lahore")
    assert response.status_code == 200
    data = response.json()
    assert "statistics" in data
    assert "businesses" in data["statistics"]
    assert "restaurants" in data["statistics"]
    assert "events" in data["statistics"]
