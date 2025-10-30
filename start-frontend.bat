@echo off
echo Starting Ghost Bus Detector Frontend...
echo.
cd frontend
echo Installing Node.js dependencies...
npm install
echo.
echo Starting React development server...
echo Frontend will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
npm run dev
pause
