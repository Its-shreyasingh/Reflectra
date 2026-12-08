$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
$FrontendDir = Join-Path $RootDir "frontend"

Write-Host "Starting Reflectra Frontend on http://localhost:5173 ..." -ForegroundColor Cyan
Set-Location $FrontendDir

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
    & npm.cmd install
}

& npm.cmd run dev
