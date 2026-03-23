#!/bin/bash
set -e

echo "============================================"
echo " Experiment 13 - Full-Stack Deployment"
echo "============================================"

echo ""
echo "[1/4] Building React production build..."
cd frontend
npm run build
cd ..

echo ""
echo "[2/4] Copying React build to Spring Boot static folder..."
cp -r frontend/build/* backend/src/main/resources/static/

echo ""
echo "[3/4] Packaging Spring Boot JAR..."
cd backend
./mvnw package -DskipTests
cd ..

echo ""
echo "[4/4] Starting Spring Boot application..."
echo " - Frontend:     http://localhost:8080"
echo " - API Health:   http://localhost:8080/api/health"
echo " - API Products: http://localhost:8080/api/products"
echo " - API Users:    http://localhost:8080/api/users"
echo ""
java -jar backend/target/backend-1.0.0.jar
