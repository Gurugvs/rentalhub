@echo off
setlocal enabledelayedexpansion
title RentalHub - Complete System Launcher
color 0B

:: Ensure working directory is set to this script's directory
cd /d "%~dp0"

echo ======================================================================
echo             🏡 RENTALHUB - MERN MANAGEMENT SYSTEM 🏡
echo               1-Click Unified Full-Stack Launcher
echo ======================================================================
echo.

:: 1. Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not found in your system PATH.
    echo Please install Node.js from https://nodejs.org/ and restart.
    echo.
    pause
    exit /b 1
)

:: 2. Ensure root dependencies (concurrently) are installed
if not exist "%~dp0node_modules\" (
    echo [1/3] Setting up launcher dependencies...
    call npm install
    echo.
)

:: 3. Ensure backend dependencies are installed
if not exist "%~dp0server\node_modules\" (
    echo [2/3] Setting up backend dependencies...
    cd /d "%~dp0server"
    call npm install
    cd /d "%~dp0"
    echo.
)

:: 4. Ensure frontend dependencies are installed
if not exist "%~dp0client\node_modules\" (
    echo [3/3] Setting up frontend dependencies...
    cd /d "%~dp0client"
    call npm install
    cd /d "%~dp0"
    echo.
)

echo.
echo ======================================================================
echo  🚀 Starting Backend Server (Port 5000) & Frontend Client (Port 5173)...
echo.
echo  🌐 Web App:    http://localhost:5173
echo  📡 Backend API: http://localhost:5000/api
echo.
echo  🔑 Demo Logins (1-Click Fill on Login Page):
echo     - 👑 Admin:   admin@rentalhub.com  / password123
echo     - 🏡 Owner:   owner@rentalhub.com  / password123
echo     - 👤 Tenant:  client@rentalhub.com / password123
echo ======================================================================
echo.

:: Automatically open browser in the background after 3 seconds
start /b cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:5173"

:: Run both Backend & Frontend concurrently with colored live logs
call npm run dev

if %errorlevel% neq 0 (
    echo.
    echo [NOTE] The application stopped.
    pause
)
