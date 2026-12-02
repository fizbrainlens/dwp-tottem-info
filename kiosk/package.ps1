# Builds the static export and assembles a ready-to-copy kiosk folder: kiosk-dist\
Set-Location (Split-Path $PSScriptRoot -Parent)
npm run build:static
if ($LASTEXITCODE -ne 0) { exit 1 }
$dist = "kiosk-dist"
if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }
New-Item -ItemType Directory $dist | Out-Null
Copy-Item out (Join-Path $dist "site") -Recurse
Copy-Item kiosk\serve.ps1, kiosk\start-kiosk.bat, kiosk\stop-kiosk.bat $dist
Write-Host "Selesai. Salin folder '$dist' ke PC kiosk lalu jalankan start-kiosk.bat"
