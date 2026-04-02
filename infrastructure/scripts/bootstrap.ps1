$ErrorActionPreference = "Stop"

Write-Host "Installing monorepo dependencies..."
cmd /c npm install

Write-Host "Building all workspaces..."
cmd /c npm run build

Write-Host "Bootstrap complete."

