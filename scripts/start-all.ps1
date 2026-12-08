$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot

Write-Host "=== Starting Reflectra Full-Stack Platform ===" -ForegroundColor Magenta

# 1. Start PostgreSQL via Docker Compose if available and port 5432 is not listening
$pgListening = Get-NetTCPConnection -LocalPort 5432 -State Listen -ErrorAction SilentlyContinue
if (-not $pgListening) {
    Write-Host "PostgreSQL not detected on port 5432. Attempting docker compose up -d..." -ForegroundColor Yellow
    Set-Location $RootDir
    docker compose up -d
    Start-Sleep -Seconds 4
} else {
    Write-Host "PostgreSQL is already listening on port 5432." -ForegroundColor Green
}

# 2. Launch Backend in a new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", (Join-Path $PSScriptRoot "start-backend.ps1")

# 3. Launch Frontend in a new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", (Join-Path $PSScriptRoot "start-frontend.ps1")

# 4. Health check loop
Write-Host "Waiting for backend health check at http://localhost:8080/actuator/health ..." -ForegroundColor Cyan
for ($i = 0; $i -lt 30; $i++) {
    try {
        $resp = Invoke-RestMethod -Uri "http://localhost:8080/actuator/health" -TimeoutSec 2
        if ($resp.status -eq "UP") {
            Write-Host "Backend is UP!" -ForegroundColor Green
            break
        }
    } catch {
        Start-Sleep -Seconds 2
    }
}

Write-Host "Reflectra URLs:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:5173"
Write-Host "  Backend:  http://localhost:8080"
Write-Host "  Database: localhost:5432"
