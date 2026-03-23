# Experiment 13 — Production-Ready Full-Stack Deployment

A full-stack application with a **React** frontend and **Spring Boot** backend, configured for production deployment.

## Project Structure

```
exp-13/
├── frontend/               # React application
│   ├── src/
│   │   ├── App.js          # Main component with API integration
│   │   └── App.css         # Production styles
│   ├── .env                # Development environment variables
│   ├── .env.production     # Production environment variables
│   └── build/              # Generated production build (after npm run build)
├── backend/                # Spring Boot application
│   ├── src/main/java/com/experiment/backend/
│   │   ├── BackendApplication.java   # Entry point
│   │   └── ApiController.java        # REST API endpoints
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── static/         # React build copied here for integrated deployment
│   ├── target/
│   │   └── backend-1.0.0.jar         # Packaged JAR
│   └── pom.xml
├── nginx.conf              # Nginx config for standalone React deployment
├── deploy.bat              # Windows one-click deployment script
├── deploy.sh               # Linux/macOS one-click deployment script
└── README.md
```

## Prerequisites

- Java 21+
- Node.js 18+
- npm 9+

## Task 1 — Generate React Production Build

```bash
cd frontend
npm install
npm run build
```

The optimized build is output to `frontend/build/`.

## Task 2 — Package Spring Boot Backend as JAR

```bash
cd backend
# Windows
powershell -Command "& 'apache-maven-3.9.6\bin\mvn.cmd' package -DskipTests"

# Linux/macOS
./mvnw package -DskipTests
```

Output: `backend/target/backend-1.0.0.jar`

## Task 3 — Environment Variables in React Build

Environment variables are configured in:

| File | Purpose |
|------|---------|
| `frontend/.env` | Development |
| `frontend/.env.production` | Production build |

Key variable:
```
REACT_APP_API_URL=http://localhost:8080/api
```

React embeds these at **build time** — `process.env.REACT_APP_API_URL` is replaced with the actual value in the compiled JS bundle.

## Task 4 — Run Backend JAR and Verify APIs

```bash
java -jar backend/target/backend-1.0.0.jar
```

Verify all APIs:

| Endpoint | Description |
|----------|-------------|
| `GET http://localhost:8080/api/health` | Health check |
| `GET http://localhost:8080/api/products` | Products list |
| `GET http://localhost:8080/api/users` | Users list |

## Task 5 — Deploy React Build

### Option A: Via Spring Boot Static Folder (Integrated — Recommended)

```bash
# Copy React build into Spring Boot static resources
xcopy /E /I /Y "frontend\build" "backend\src\main\resources\static"   # Windows
cp -r frontend/build/* backend/src/main/resources/static/              # Linux/macOS

# Rebuild JAR with static files
powershell -Command "& 'backend\apache-maven-3.9.6\bin\mvn.cmd' package -DskipTests"

# Run — serves both frontend and backend on port 8080
java -jar backend/target/backend-1.0.0.jar
```

Frontend available at: **http://localhost:8080**

### Option B: Via Nginx (Standalone)

```bash
# Install Nginx, then copy build files
cp -r frontend/build/* /usr/share/nginx/html/
cp nginx.conf /etc/nginx/conf.d/default.conf
nginx -s reload
```

Nginx proxies `/api/*` requests to the Spring Boot backend on port 8080.

## Task 6 — Test in Browser

After running the JAR, open **http://localhost:8080** in a browser.

Expected results:
- ✅ Health Check card shows `Status: UP`
- ✅ Products table shows 3 products (Laptop, Phone, Tablet)
- ✅ Users table shows 2 users (Alice, Bob)

### One-Click Deployment

```bash
# Windows
deploy.bat

# Linux/macOS
chmod +x deploy.sh && ./deploy.sh
```

## API Reference

```
GET /api/health    → { "status": "UP", "message": "Backend is running" }
GET /api/products  → [ { "id": 1, "name": "Laptop", "price": 999.99 }, ... ]
GET /api/users     → [ { "id": 1, "name": "Alice", "email": "alice@example.com" }, ... ]
```
