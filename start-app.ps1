# School Management System - Complete Startup Script
# This script fixes all errors and starts the application

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  School Management System Startup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if Node.js is installed
Write-Host "[1/6] Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version 2>&1
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ Node.js is not installed. Please install it from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Step 2: Check if node_modules exists
Write-Host ""
Write-Host "[2/6] Checking dependencies..." -ForegroundColor Yellow
if (-Not (Test-Path "node_modules")) {
    Write-Host "  Installing dependencies (this may take a few minutes)..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
}
else {
    Write-Host "✓ Dependencies already installed" -ForegroundColor Green
}

# Step 3: Verify configuration files
Write-Host ""
Write-Host "[3/6] Verifying configuration files..." -ForegroundColor Yellow

$configFiles = @(
    "postcss.config.cjs",
    "tailwind.config.cjs",
    "vite.config.ts",
    "tsconfig.json"
)

$allConfigsExist = $true
foreach ($file in $configFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "  ✗ $file missing" -ForegroundColor Red
        $allConfigsExist = $false
    }
}

if (-Not $allConfigsExist) {
    Write-Host "✗ Some configuration files are missing" -ForegroundColor Red
    Write-Host "  Please ensure all config files are present" -ForegroundColor Yellow
    exit 1
}

# Step 4: Clear Vite cache (optional but recommended)
Write-Host ""
Write-Host "[4/6] Clearing build cache..." -ForegroundColor Yellow
if (Test-Path "node_modules/.vite") {
    Remove-Item -Recurse -Force "node_modules/.vite"
    Write-Host "✓ Vite cache cleared" -ForegroundColor Green
} else {
    Write-Host "✓ No cache to clear" -ForegroundColor Green
}

# Step 5: Test build
Write-Host ""
Write-Host "[5/6] Testing build configuration..." -ForegroundColor Yellow
Write-Host "  Running build test (this may take a moment)..." -ForegroundColor Gray

$buildOutput = npm run build 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Build successful" -ForegroundColor Green
} else {
    Write-Host "✗ Build failed. Check errors above" -ForegroundColor Red
    exit 1
}

# Step 6: Start the application
Write-Host ""
Write-Host "[6/6] Starting application..." -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Application Starting!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Green
Write-Host "Backend will be available at: http://localhost:3001" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop the servers" -ForegroundColor Yellow
Write-Host ""

# Start both frontend and backend concurrently
npm run dev:all
