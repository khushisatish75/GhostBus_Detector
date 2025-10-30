@echo off
echo Starting Ghost Bus Detector Backend...
echo.
cd backend
echo Installing Python dependencies...
pip install -r requirements.txt
echo.
echo Starting FastAPI server...
echo Backend will be available at: http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
uvicorn app:app --reload --host 0.0.0.0 --port 8000
pause
