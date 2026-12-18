@echo off
echo Starting VitalSprings Healthcare Platform...
echo ==========================================

echo Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python not found. Please install Python 3.8 or higher.
    echo Download from: https://www.python.org/downloads/
    pause
    exit /b
)

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js not found. Please install Node.js 14 or higher.
    echo Download from: https://nodejs.org/
    pause
    exit /b
)

echo Installing dependencies...
echo Installing frontend dependencies...
cd frontend
npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies.
    pause
    exit /b
)
cd ..

echo Installing backend dependencies...
cd backend
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies.
    echo Please make sure you have pip installed and internet connection.
    pause
    exit /b
)
cd ..

echo Starting servers...
echo ==========================================
echo VitalSprings Healthcare Platform
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:8000
echo Press Ctrl+C to stop both servers
echo ==========================================
echo.

start "VitalSprings Backend" cmd /k "cd backend && python start_server.py"
start "VitalSprings Frontend" cmd /k "cd frontend && npm run dev"

echo Servers started successfully!
echo.
echo Please wait for both servers to initialize...
echo.
echo Then open your browser and go to: http://localhost:3000
echo.
echo Close this window to stop the servers.
pause