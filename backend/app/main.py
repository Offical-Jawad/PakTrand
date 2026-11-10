from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.core.config import settings
from app.core.database import Base, engine
from app.core.seed import seed_database

# Existing Routers
from app.routers import (
    auth, businesses, products, services_restaurants,
    jobs, properties_vehicles, deals, search, interactions, admin,
    locations, owner
)

# PAKTREND V2 Advanced Routers
from app.routers import (
    orders, marketplace_seller, bookings, events,
    disputes, team_claim, ai_v2, growth_seo,
    security, payments_gateway, realtime_ws
)

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Pakistan's Premier Local Marketplace, AI & Discovery Platform V2 API",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create uploads directory if not exists
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

all_routers = [
    auth.router,
    locations.router,
    businesses.router,
    products.router,
    services_restaurants.router,
    jobs.router,
    properties_vehicles.router,
    deals.router,
    search.router,
    interactions.router,
    owner.router,
    admin.router,
    # V2 Routers
    orders.router,
    marketplace_seller.router,
    bookings.router,
    events.router,
    disputes.router,
    team_claim.router,
    ai_v2.router,
    growth_seo.router,
    security.router,
    payments_gateway.router,
    realtime_ws.router
]

# Mount all routers under /api/v1 (V2 standard) and /api (backward compatibility)
for r in all_routers:
    app.include_router(r, prefix="/api/v1")
    app.include_router(r, prefix="/api")

@app.on_event("startup")
def startup_event():
    # Automatically seed sample data if clean database
    try:
        seed_database()
    except Exception as e:
        print(f"Startup seed notice: {e}")

@app.get("/")
def root():
    return {
        "platform": "PakTrend V2",
        "tagline": "پاکستان میں جو کچھ Trend میں ہے، سب ایک جگہ",
        "status": "Online",
        "version": "2.0.0",
        "docs": "/docs",
        "api_v1": "/api/v1",
        "api_v2_ready": True
    }

@app.get("/api/health")
@app.get("/api/v1/health")
def health_check():
    return {"status": "healthy", "service": "PakTrend V2 API", "environment": "production-ready"}
