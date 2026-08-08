@echo off
title RentalHub - Database Seeder
color 0A

echo ======================================================================
echo             🏡 RENTALHUB - DATABASE SEEDER 🏡
echo ======================================================================
echo.
echo Seeding database with Admin, Owners, Tenants, and sample properties...
echo.

cd /d "%~dp0server"
npm run seed

echo.
echo ======================================================================
echo Database seeding complete!
echo ======================================================================
pause
