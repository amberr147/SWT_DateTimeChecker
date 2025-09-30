@echo off
cls
echo ========================================
echo   DATE TIME CHECKER - LAMBDATEST SETUP
echo ========================================
echo.

echo 🔍 Checking if app is running on port 3000...
netstat -an | findstr ":3000" >nul
if %errorlevel% == 0 (
    echo ✅ App is running on port 3000
) else (
    echo ❌ App is NOT running on port 3000
    echo 📱 Starting app in new window...
    start cmd /k "cd /d %~dp0 && npm start"
    echo ⏳ Waiting 15 seconds for app to start...
    timeout /t 15 /nobreak > nul
)

echo.
echo 🚇 Starting LambdaTest Tunnel...
start cmd /k "cd /d %~dp0 && npm run tunnel"

echo ⏳ Waiting 10 seconds for tunnel to establish...
timeout /t 10 /nobreak > nul

echo.
echo 🧪 Running simple debug test...
npm run debug:simple

echo.
echo 📊 If debug test passes, you can run:
echo    npm run test:single
echo    npm run test:cross-browser
echo.
pause