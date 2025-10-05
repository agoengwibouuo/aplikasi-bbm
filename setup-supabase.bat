@echo off
echo ========================================
echo Setup Supabase Environment Variables
echo ========================================
echo.

echo Please enter your Supabase credentials:
echo.

set /p SUPABASE_URL="Enter your Supabase URL (e.g., https://abcdefghijklmnop.supabase.co): "
set /p SUPABASE_KEY="Enter your Supabase anon key: "

echo.
echo Updating .env file...

echo # Supabase Configuration > .env
echo VITE_SUPABASE_URL=%SUPABASE_URL% >> .env
echo VITE_SUPABASE_ANON_KEY=%SUPABASE_KEY% >> .env
echo. >> .env
echo # App Configuration >> .env
echo VITE_APP_NAME=BBM Management System >> .env
echo VITE_APP_VERSION=1.0.0 >> .env

echo.
echo ✅ Environment variables updated successfully!
echo.
echo Please restart your development server:
echo npm run dev
echo.
pause
