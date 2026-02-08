# AnswerScore.io Development Server Script
# Runs both backend (FastAPI) and frontend (Next.js) concurrently

Write-Host "Starting AnswerScore.io Development Environment..." -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "Error: Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

# Kill existing processes on ports 3000 and 8000
Write-Host "Cleaning up existing processes..." -ForegroundColor Yellow
$ports = @(3000, 8000)
foreach ($port in $ports) {
    $processes = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
    if ($processes) {
        foreach ($pid in $processes) {
            Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
            Write-Host "  Stopped process $pid on port $port" -ForegroundColor Green
        }
    }
}

Start-Sleep -Seconds 1

Write-Host "Starting servers..." -ForegroundColor Cyan
Write-Host ""

# Start Backend in a new PowerShell window
$backendScript = @"
Write-Host 'Starting Backend Server (FastAPI)...' -ForegroundColor Magenta
Set-Location backend
python main.py
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript

# Start Frontend in a new PowerShell window
$frontendScript = @"
Write-Host 'Starting Frontend Server (Next.js)...' -ForegroundColor Blue
npm run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript

Write-Host ""
Write-Host "Servers are starting in separate windows." -ForegroundColor Green
Write-Host "Frontend:  http://localhost:3000" -ForegroundColor White
Write-Host "Backend:   http://localhost:8000" -ForegroundColor White
Write-Host ""
Write-Host "Tip: Close the new windows to stop the servers." -ForegroundColor Yellow
Write-Host ""
