Write-Host "`n=== GEI Server Startup Script ===" -ForegroundColor Cyan
Write-Host "Checking current status..." -ForegroundColor Yellow

# Check if servers are running
$backend = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
$frontend = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue

# Kill existing processes
if ($backend) {
    Write-Host "Stopping existing backend..." -ForegroundColor Yellow
    Stop-Process -Id $backend.OwningProcess -Force
    Start-Sleep 2
}

if ($frontend) {
    Write-Host "Stopping existing frontend..." -ForegroundColor Yellow  
    Stop-Process -Id $frontend.OwningProcess -Force
    Start-Sleep 2
}

Write-Host "`nStarting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit"
    "-Command"
    "cd '$PSScriptRoot\server'; npm run dev"
) -WindowStyle Normal

Start-Sleep 8

Write-Host "Starting Frontend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit"
    "-Command"
    "cd '$PSScriptRoot'; npm run dev"
) -WindowStyle Normal

Start-Sleep 5

Write-Host "`n=== Testing Services ===" -ForegroundColor Cyan
try {
    $data = Invoke-RestMethod "http://localhost:5000/api/businesses?limit=1" -UseBasicParsing
    Write-Host "✓ Backend API working - $($data.total) businesses in database" -ForegroundColor Green
    Write-Host "✓ Latest: $($data.businesses[0].name)" -ForegroundColor Yellow
} catch {
    Write-Host "✗ Backend API error: $_" -ForegroundColor Red
}

Write-Host "`n✓ Servers started! Open http://localhost:3000 in your browser" -ForegroundColor Green
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
