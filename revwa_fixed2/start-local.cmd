@echo off
setlocal

cd /d "%~dp0"
set "PORT=3000"

if not "%~1"=="" set "PORT=%~1"

if not exist "node_modules\.bin\next.cmd" (
  echo Installing the website dependencies. This only happens the first time.
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo Setup did not complete. Make sure Node.js is installed, then try again.
    pause
    exit /b 1
  )
)

echo.
echo Starting MINIAUTO at http://localhost:%PORT%
echo Keep this window open while you preview the website.
echo.
call node_modules\.bin\next.cmd dev --port %PORT%
