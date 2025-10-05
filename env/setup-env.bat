@echo off
echo Copying environment configuration...

if exist "env\config.env" (
    copy "env\config.env" "environment.env"
    echo Environment file copied successfully as environment.env!
    echo Please edit environment.env file with your Supabase credentials.
    echo Then rename it to .env
) else (
    echo Error: env\config.env not found!
    echo Please create env\config.env first.
)

pause
