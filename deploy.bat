@echo off
echo ============================================
echo  Experiment 13 - Full-Stack Deployment
echo ============================================

echo.
echo [1/4] Building React production build...
cd frontend
npm run build
if %errorlevel% neq 0 (echo React build failed && exit /b 1)
cd ..

echo.
echo [2/4] Copying React build to Spring Boot static folder...
xcopy /E /I /Y "frontend\build" "backend\src\main\resources\static"

echo.
echo [3/4] Packaging Spring Boot JAR...
powershell -Command "& 'backend\apache-maven-3.9.6\bin\mvn.cmd' package -DskipTests -f 'backend\pom.xml'"
if %errorlevel% neq 0 (echo Maven build failed && exit /b 1)

echo.
echo [4/4] Starting Spring Boot application...
echo  - Frontend: http://localhost:8080
echo  - API Health: http://localhost:8080/api/health
echo  - API Products: http://localhost:8080/api/products
echo  - API Users: http://localhost:8080/api/users
echo.
java -jar backend\target\backend-1.0.0.jar
