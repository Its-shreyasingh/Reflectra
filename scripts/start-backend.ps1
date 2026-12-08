$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
$BackendDir = Join-Path $RootDir "backend"
$EnvFile = Join-Path $RootDir ".env"

if (Test-Path $EnvFile) {
    Get-Content $EnvFile | ForEach-Object {
        if ($_ -match "^\s*([^#][^=]+)=(.*)$") {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
    Write-Host "Loaded environment variables from .env" -ForegroundColor Green
} else {
    Write-Host "Warning: .env not found. Using application.yml defaults (copy .env.example to .env)." -ForegroundColor Yellow
}

Write-Host "Starting Reflectra Backend on http://localhost:8080 ..." -ForegroundColor Cyan
Set-Location $BackendDir
& .\mvnw.cmd spring-boot:run
