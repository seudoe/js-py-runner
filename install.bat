@echo off
echo Setting up CodeRun Platform...

node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

if not exist .env.local (
    copy .env.example .env.local
    echo Created .env.local from .env.example
)

echo.
echo Setup complete!
echo Run "npm run dev" to start CodeRun at http://localhost:3000
pause
