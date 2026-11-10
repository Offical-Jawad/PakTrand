# PakTrend Backend API (Python & FastAPI)

## Overview
High-performance REST API backend for **PakTrend** ("پاکستان میں جو کچھ Trend میں ہے، سب ایک جگہ"), built using:
- **FastAPI**
- **SQLAlchemy 2.0**
- **PostgreSQL / SQLite**
- **JWT Authentication**
- **Pydantic v2**
- **Alembic Migrations**

## Setup Instructions

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```

3. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```

4. Configuration (`.env`):
   Default uses SQLite (`sqlite:///./paktrend.db`) for immediate zero-config local run, or set PostgreSQL:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/paktrend"
   ```

5. Run the server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

6. Open interactive API docs:
   - Swagger UI: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`

## Default Test Accounts
- **Admin**: `admin@paktrend.pk` / `admin123`
- **Business Owner**: `owner@paktrend.pk` / `owner123`
- **Customer**: `user@paktrend.pk` / `user123`
