@echo off
title OmniGrow website
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is not installed on this computer.
  echo Install the LTS version from https://nodejs.org then double-click this file again.
  echo.
  pause
  exit /b
)

if not exist node_modules\vite (
  echo First run: installing packages, this takes a minute or two...
  call npm install
  if errorlevel 1 (
    echo.
    echo Installing packages failed. Check your internet connection and try again.
    pause
    exit /b
  )
)

echo.
echo Starting the OmniGrow website...
echo Your browser will open by itself when it is ready.
echo Keep this window open while you use the site. Close it to stop.
echo.
call npm run dev -- --port 5173 --host 127.0.0.1 --open
echo.
echo The website stopped. If you see an error above, send a screenshot of this window.
pause
