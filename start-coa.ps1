# Windows one-command launcher for AWS Context Ontology Accelerator (COA).
# Prebuilt Smithy artifacts are already committed in smithy-generated/, so
# Java/Gradle are NOT needed to install and start the web app.
#
# Usage:
#   .\start-coa.ps1              # Install JS deps (first run) & start web app
#   .\start-coa.ps1 -SyncPython  # Also sync Python workspace with uv (optional)

param(
    [switch]$SyncPython
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "=== AWS Context Ontology Accelerator (Windows Launcher) ===" -ForegroundColor Cyan

# 1. Check Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Node.js is not installed. Install Node.js 24+ (or 20+ LTS) from https://nodejs.org/ and re-run." -ForegroundColor Red
    exit 1
}
Write-Host "OK: Node.js $(node -v)" -ForegroundColor Green

# 2. Ensure pnpm is installed (matches .mise.toml pin if missing)
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "Installing pnpm@10.34.5 globally..." -ForegroundColor Yellow
    npm install -g pnpm@10.34.5
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install pnpm." -ForegroundColor Red
        exit 1
    }
}
Write-Host "OK: pnpm $(pnpm --version)" -ForegroundColor Green

# 3. Verify prebuilt Smithy clients exist
$cpClient = Join-Path $PSScriptRoot "smithy-generated\control-plane-typescript-client\dist-es\index.js"
$dlClient = Join-Path $PSScriptRoot "smithy-generated\data-layer-typescript-client\dist-es\index.js"
if (-not (Test-Path $cpClient) -or -not (Test-Path $dlClient)) {
    Write-Host "ERROR: Prebuilt TypeScript clients missing in smithy-generated\." -ForegroundColor Red
    Write-Host "Install Java 17-24 and run ./scripts/smithy-generate.sh in Git Bash / WSL." -ForegroundColor Yellow
    exit 1
}
Write-Host "OK: Prebuilt Smithy TypeScript clients found" -ForegroundColor Green

# 4. Ensure runtime-config.json exists
$runtimeConfig = Join-Path $PSScriptRoot "packages\web-app\public\runtime-config.json"
$exampleConfig = Join-Path $PSScriptRoot "packages\web-app\public\runtime-config.example.json"
if (-not (Test-Path $runtimeConfig)) {
    Copy-Item $exampleConfig $runtimeConfig
    Write-Host "Created packages\web-app\public\runtime-config.json from example." -ForegroundColor Yellow
}

# 5. Optional Python workspace sync (for tests, backend work, or CDK Python deps)
if ($SyncPython) {
    if (-not (Get-Command uv -ErrorAction SilentlyContinue)) {
        Write-Host "ERROR: uv is not installed. Install uv (https://docs.astral.sh/uv/) or re-run without -SyncPython." -ForegroundColor Red
        exit 1
    }
    Write-Host "`nSyncing Python workspace with uv..." -ForegroundColor Cyan
    uv sync --all-packages
    if ($LASTEXITCODE -ne 0) {
        Write-Host "WARN: uv sync failed (check internet/DNS). Continuing to start web app..." -ForegroundColor Yellow
    }
}

# 6. Install workspace JS dependencies (links @coa/control-plane-client, @coa/data-layer-client, @coa/shared)
Write-Host "`nInstalling Node dependencies (pnpm install --frozen-lockfile)..." -ForegroundColor Cyan
pnpm install --frozen-lockfile
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: pnpm install failed." -ForegroundColor Red
    exit 1
}

# 7. Start the COA web app dev server
Write-Host "`nStarting COA web app at http://localhost:5173/ ..." -ForegroundColor Green
Write-Host "Tip: See WINDOWS-QUICKSTART.md to deploy AWS resources and configure runtime-config.json." -ForegroundColor DarkGray
pnpm --filter coa-web-app dev
