@echo off
echo 🚀 Setting up CodeRun Platform...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Copy environment files
echo ⚙️ Setting up environment files...
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo ✅ Created backend\.env (please update with your settings)
)

if not exist frontend\.env.local (
    echo NEXT_PUBLIC_API_URL=http://localhost:3001/api > frontend\.env.local
    echo ✅ Created frontend\.env.local
)

echo.
echo 🎉 Setup complete!
echo.
echo To start the development servers:
echo   npm run dev
echo.
echo Or start them individually:
echo   npm run dev:frontend  # Frontend on http://localhost:3000
echo   npm run dev:backend   # Backend on http://localhost:3001
echo.
echo 📚 API Documentation: http://localhost:3001/api-docs
echo 🏥 Health Check: http://localhost:3001/health
pause