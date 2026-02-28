@echo off
echo ==========================================
echo   Student Enrollment System - Backend
echo ==========================================
echo.
echo Checking for Maven...
call mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Maven is not installed or not in your PATH.
    echo Please install Maven or add it to your PATH.
    echo.
    echo Alternatively, if you have IntelliJ IDEA:
    echo 1. Open 'backend' folder in IntelliJ
    echo 2. Run 'StudentEnrollmentApplication'
    echo.
    pause
    exit /b 1
)

echo Maven found! Starting backend...
cd backend
mvn spring-boot:run
pause
