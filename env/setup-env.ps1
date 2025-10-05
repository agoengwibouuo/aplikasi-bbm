# PowerShell script untuk setup environment
Write-Host "Copying environment configuration..." -ForegroundColor Green

if (Test-Path "env\config.env") {
    Copy-Item "env\config.env" ".env" -Force
    Write-Host "Environment file copied successfully!" -ForegroundColor Green
    Write-Host "Please edit .env file with your Supabase credentials." -ForegroundColor Yellow
} else {
    Write-Host "Error: env\config.env not found!" -ForegroundColor Red
    Write-Host "Please create env\config.env first." -ForegroundColor Red
}

Read-Host "Press Enter to continue"
