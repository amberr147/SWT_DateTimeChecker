@echo off
echo ================================
echo   DATE TIME CHECKER - LAMBDATEST
echo ================================
echo.

echo 🚀 Starting Date Time Checker...
start cmd /k "npm start"

echo ⏳ Waiting for app to start (10 seconds)...
timeout /t 10 /nobreak > nul

echo.
echo 📋 Choose testing option:
echo 1. Run Unit Tests (Local)
echo 2. Run Single Browser Test (Chrome)
echo 3. Run Cross-Browser Test (All browsers)
echo 4. Open LambdaTest Dashboard
echo 5. Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo 🧪 Running Unit Tests...
    npm test -- --watchAll=false
) else if "%choice%"=="2" (
    echo 🌐 Running Single Browser Test on LambdaTest...
    npm run test:single
) else if "%choice%"=="3" (
    echo 🌍 Running Cross-Browser Tests on LambdaTest...
    npm run test:cross-browser
) else if "%choice%"=="4" (
    echo 📊 Opening LambdaTest Dashboard...
    start https://automation.lambdatest.com/
) else if "%choice%"=="5" (
    echo 👋 Goodbye!
    exit
) else (
    echo ❌ Invalid choice!
    pause
)

echo.
echo ✅ Test completed! Check the results above.
echo 📱 For detailed reports, visit: https://automation.lambdatest.com/
pause