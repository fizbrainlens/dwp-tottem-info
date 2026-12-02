@echo off
setlocal
set PORT=8080
set URL=http://localhost:%PORT%/
cd /d "%~dp0"

rem Start the local server hidden
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0serve.ps1" -Port %PORT%

rem Wait until the server answers (max ~15s)
powershell -NoProfile -Command "for($i=0;$i -lt 30;$i++){try{(Invoke-WebRequest -UseBasicParsing '%URL%' -TimeoutSec 1)|Out-Null;exit 0}catch{Start-Sleep -Milliseconds 500}};exit 1"

set CHROME=
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe

set FLAGS=--kiosk --no-first-run --disable-pinch --overscroll-history-navigation=0 --autoplay-policy=no-user-gesture-required --user-data-dir="%TEMP%\dwp-kiosk-profile"

if defined CHROME (
	start "" "%CHROME%" %FLAGS% %URL%
) else (
	start "" msedge %FLAGS% %URL%
)
