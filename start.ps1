$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$python = Join-Path $root ".venv\Scripts\python.exe"
$frontendRunner = Join-Path $root "frontend\scripts\react-scripts-with-root-env.js"
$reactScripts = Join-Path $root "frontend\node_modules\react-scripts\bin\react-scripts.js"

if (-not (Test-Path $python)) {
    Write-Error "Python virtual environment not found at $python. Run: python -m venv .venv"
}

if (-not (Test-Path $reactScripts)) {
    Write-Error "Frontend dependencies not found. Run: npm.cmd install in the frontend folder."
}

Write-Host "Starting backend at http://localhost:5001"
$backend = Start-Process -FilePath $python `
    -ArgumentList "app.py" `
    -WorkingDirectory (Join-Path $root "backend") `
    -WindowStyle Hidden `
    -PassThru

Write-Host "Starting frontend at http://localhost:3000"
$frontend = Start-Process -FilePath "node" `
    -ArgumentList "`"$frontendRunner`" start" `
    -WorkingDirectory (Join-Path $root "frontend") `
    -WindowStyle Hidden `
    -PassThru

Write-Host ""
Write-Host "Project is running:"
Write-Host "Backend:  http://localhost:5001"
Write-Host "Frontend: http://localhost:3000"
Write-Host ""
Write-Host "Backend PID:  $($backend.Id)"
Write-Host "Frontend PID: $($frontend.Id)"
Write-Host "Stop them with: Stop-Process -Id $($backend.Id), $($frontend.Id)"
