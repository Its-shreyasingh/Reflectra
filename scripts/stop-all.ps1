Write-Host "Stopping Reflectra services on ports 5173 and 8080..." -ForegroundColor Yellow

foreach ($port in @(5173, 8080)) {
    $conns = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    foreach ($c in $conns) {
        try {
            Stop-Process -Id $c.OwningProcess -Force -ErrorAction SilentlyContinue
            Write-Host "Stopped process $($c.OwningProcess) on port $port" -ForegroundColor Green
        } catch {}
    }
}

Write-Host "Reflectra frontend and backend stopped." -ForegroundColor Cyan
