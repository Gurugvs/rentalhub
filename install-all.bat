@echo off
title RentalHub - Install All Dependencies
color 0E

echo ======================================================================
echo             🏡 RENTALHUB - INSTALLING DEPENDENCIES 🏡
echo ======================================================================
echo.

echo [1/2] Installing backend dependencies...
cd /d "%~dp0server"
call npm install

echo.
echo [2/2] Installing frontend dependencies...
cd /d "%~dp0client"
call npm install

echo.
echo ======================================================================
echo All dependencies installed successfully!
echo You can now double click 'start.bat' to run the application.
echo ======================================================================
pause
