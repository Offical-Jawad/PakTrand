@echo off
title PAKTREND - Runner
echo ========================================================
echo        🇵🇰 PAKTREND - Launching Backend & Frontend
echo        "پاکستان میں جو کچھ Trend میں ہے، سب ایک جگہ"
echo ========================================================

echo [1/2] Starting Python FastAPI Backend on port 8000...
start "PakTrend Backend" cmd /k "cd /d "%~dp0backend" && .\venv\Scripts\activate && uvicorn app.main:app --port 8000 --reload"

timeout /t 3 /nobreak >nul

echo [2/2] Starting React Vite Frontend on port 5173...
start "PakTrend Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

timeout /t 3 /nobreak >nul

echo Opening PakTrend in your browser...
start http://127.0.0.1:5173/

echo ========================================================
echo PakTrend is now RUNNING!
echo Frontend: http://127.0.0.1:5173/
echo Backend:  http://127.0.0.1:8000/
echo API Docs: http://127.0.0.1:8000/docs
echo ========================================================
pause
