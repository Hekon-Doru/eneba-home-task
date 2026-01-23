# Eneba Home Task – Full-Stack Application

A full-stack Eneba-style search results page built with **Laravel 11** and **React 18** + TypeScript. Features a product search interface with filtering, pagination, and wishlist management.

## Project Overview

- **Backend:** Laravel 11 + PostgreSQL/MariaDB
- **Frontend:** React 18 + TypeScript + TailwindCSS + Vite
- **Deployment:** Docker Compose (recommended) or local XAMPP setup

## Prerequisites

Choose one of the following setup methods:

### Option 1: Docker (Recommended)
- **Docker Desktop** for Windows
- **Docker Compose** (included with Docker Desktop)

### Option 2: Local XAMPP Setup
- **PHP 8.2+** (via XAMPP)
- **Composer** (PHP package manager)
- **Node.js 18+** and **npm**
- **XAMPP** (Apache + MariaDB)

---

## Quick Start

### Method 1: Docker Setup (Recommended)

#### 1. Build and start all services
```bash
docker-compose up -d --build
```

This single command will:
- Build the backend (Laravel) and frontend (React) Docker images
- Start PostgreSQL database container
- Run database migrations and seed sample data
- Start the Laravel backend API
- Start the React frontend with Nginx

#### 2. Access the application

- **Frontend**: [http://localhost](http://localhost)
- **Backend API**: [http://localhost:8000/api](http://localhost:8000/api)
- **Database**: localhost:5432 (PostgreSQL)

#### 3. Stop the application
```bash
docker-compose down
```

#### 4. View logs (optional)
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

#### 5. Execute backend commands (optional)
```bash
# Access backend container
docker exec -it eneba-backend sh

# Run migrations
docker exec -it eneba-backend php artisan migrate

# Seed database
docker exec -it eneba-backend php artisan db:seed
```

---

### Method 2: Local XAMPP Setup

> **Note:** This method requires manual configuration of PHP, Composer, and MariaDB.

#### Prerequisites Check
```bash
# Verify installations
php -v          # Should be 8.2+
composer -v     # Composer version
node -v         # Node.js 18+
npm -v          # npm version
```

#### 1. Start XAMPP Services
1. Open **XAMPP Control Panel**
2. Start **Apache**
3. Start **MySQL** (MariaDB)

#### 2. Backend Setup (Laravel)

#### 2. Backend Setup (Laravel)

##### Navigate to backend directory
```bash
cd eneba-backend
```

##### Install PHP dependencies
```bash
composer install
```

##### Configure environment
```bash
# Copy example environment file
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=eneba
DB_USERNAME=root
DB_PASSWORD=
```

> **Note:** Default XAMPP MariaDB credentials are usually `root` with no password.

##### Generate application key
```bash
php artisan key:generate
```

##### Create database
Create a database named `eneba` using phpMyAdmin or MySQL CLI:
```bash
# Via MySQL CLI
mysql -u root -e "CREATE DATABASE eneba;"
```

##### Run migrations and seed database
```bash
php artisan migrate:fresh --seed
```

This will:
- Create all required database tables
- Populate the database with 50 sample products and test users

##### Start Laravel development server
```bash
php artisan serve
```

Backend will be available at: **http://localhost:8000**

---

#### 3. Frontend Setup (React + Vite)

##### Open a new terminal and navigate to frontend directory
```bash
cd eneba-front-end
```

##### Install Node.js dependencies
```bash
npm install
```

##### Start Vite development server
```bash
npm run dev
```

Frontend will be available at: **http://localhost:5173** (or next available port)

---

## Running Both Servers

You'll need **two terminal windows**:

**Terminal 1 – Backend:**
```bash
cd eneba-backend
php artisan serve
```

**Terminal 2 – Frontend:**
```bash
cd eneba-front-end
npm run dev
```

The frontend will automatically connect to the backend API at `http://localhost:8000`.

---

---

## Docker Management

### Useful Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Remove all containers and volumes
docker-compose down -v
```

### Backend Container Commands

```bash
# Access backend shell
docker exec -it eneba-backend sh

# Run migrations
docker exec -it eneba-backend php artisan migrate

# Seed database
docker exec -it eneba-backend php artisan db:seed

# Reset database
docker exec -it eneba-backend php artisan migrate:fresh --seed

# Clear cache
docker exec -it eneba-backend php artisan cache:clear
```

### Database Access

```bash
# Access PostgreSQL CLI
docker exec -it eneba-db psql -U postgres -d eneba

# Backup database
docker exec eneba-db pg_dump -U postgres eneba > backup.sql

# Restore database
cat backup.sql | docker exec -i eneba-db psql -U postgres -d eneba
```

---

## Project Structure

```
eneba-home-task/
├── eneba-backend/              # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/   # API controllers
│   │   ├── Models/             # Eloquent models (Product, User, Wishlist)
│   │   └── Providers/
│   ├── database/
│   │   ├── migrations/         # Database schema
│   │   ├── factories/          # Model factories
│   │   └── seeders/            # Database seeders
│   ├── routes/
│   │   └── api.php             # API route definitions
│   ├── .env                    # Environment configuration
│   └── artisan                 # Laravel CLI
│
├── eneba-front-end/            # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── types/              # TypeScript interfaces
│   │   ├── utils/              # Utility functions
│   │   ├── App.tsx             # Main App component
│   │   └── main.tsx            # Entry point
│   ├── package.json
│   └── vite.config.ts          # Vite configuration
│
└── README.md                   # This file
```

---

## API Endpoints

The backend provides the following REST API endpoints:

### Products
- **`GET /api/products`** – List all products with pagination and filtering
  - Query parameters:
    - `search`: Search by product name or description
    - `region`: Filter by region (e.g., GLOBAL, EU, NA)
    - `platform`: Filter by platform (e.g., Steam, Epic)
    - `min_price`: Minimum price filter
    - `max_price`: Maximum price filter
    - `per_page`: Items per page (default: 15)
    - `page`: Page number

- **`GET /api/products/{id}`** – Get a single product by ID

### Wishlist
- **`POST /api/wishlist`** – Add a product to wishlist
  - Request body: `{ "product_id": 1, "user_id": 1 }`

- **`DELETE /api/wishlist/{id}`** – Remove a product from wishlist

---

---

## Development Workflow

### Docker Workflow
```bash
# Start development environment
docker-compose up -d

# View logs to monitor activity
docker-compose logs -f

# Make code changes (hot-reload enabled for frontend)
# Backend changes require container restart:
docker-compose restart backend

# Stop environment
docker-compose down
```

### XAMPP Workflow

**Terminal 1 – Backend:**
```bash
cd eneba-backend
php artisan serve
```

**Terminal 2 – Frontend:**
```bash
cd eneba-front-end
npm run dev
```

Both servers will run concurrently, with the frontend making API calls to the backend.

### Database Management

#### Docker Database
```bash
# Reset database with fresh data
docker exec -it eneba-backend php artisan migrate:fresh --seed

# Run specific seeder
docker exec -it eneba-backend php artisan db:seed --class=ProductSeeder

# Access database
docker exec -it eneba-db psql -U postgres -d eneba
```

#### XAMPP Database
```bash
# Reset database with fresh data
cd eneba-backend
php artisan migrate:fresh --seed
```

Access via phpMyAdmin (http://localhost/phpmyadmin):
- **Host:** 127.0.0.1
- **Port:** 3306
- **Database:** eneba
- **User:** root
- **Password:** (leave empty)

---

## Available Commands

### Backend Commands

```bash
# Generate Laravel key
php artisan key:generate

# Run migrations
php artisan migrate

# Reset database
php artisan migrate:fresh --seed

# Run tests
php artisan test

# Clear cache
php artisan cache:clear
php artisan config:clear
```

### Frontend Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## Testing

### Manual Backend Testing

Test API endpoints using `curl` or a tool like Postman:

```bash
# Get all products
curl http://localhost:8000/api/products

# Search for products
curl "http://localhost:8000/api/products?search=neon"

# Filter by region
curl "http://localhost:8000/api/products?region=GLOBAL"

# Filter by platform
curl "http://localhost:8000/api/products?platform=Steam"

# Add to wishlist
curl -X POST http://localhost:8000/api/wishlist \
  -H "Content-Type: application/json" \
  -d '{"product_id": 1, "user_id": 1}'

# Remove from wishlist
curl -X DELETE http://localhost:8000/api/wishlist/1
```

### Frontend Testing

The React application includes components for:
- Product search and filtering
- Dynamic result pagination
- Wishlist management
- Responsive grid layout

---

## Troubleshooting

### Docker Issues

**Port Already in Use**
```bash
# Stop conflicting services or change ports in docker-compose.yml
# For example, change frontend port from 80 to 8080:
# ports:
#   - "8080:80"
```

**Container Won't Start**
```bash
# Check logs
docker-compose logs backend

# Rebuild containers
docker-compose down -v
docker-compose up -d --build
```

**Database Connection Issues**
```bash
# Ensure database is running
docker-compose ps

# Check backend environment variables
docker exec -it eneba-backend env | grep DB_

# Restart backend
docker-compose restart backend
```

**Changes Not Reflecting**
```bash
# Frontend: Should hot-reload automatically
# Backend: Restart container
docker-compose restart backend

# Or rebuild
docker-compose up -d --build backend
```

---

### XAMPP/Local Issues

**XAMPP Services Not Starting**
- Check if ports 80 (Apache) or 3306 (MySQL) are already in use
- Try running XAMPP as Administrator
- Check XAMPP logs in `xampp/apache/logs/` and `xampp/mysql/logs/`

**Database Connection Error**
- Ensure XAMPP MariaDB is running (green indicator in XAMPP Control Panel)
- Verify `.env` database credentials match XAMPP setup
- Check that the `eneba` database exists in phpMyAdmin

**Port Already in Use (8000)**
```bash
# Use a different port for Laravel
php artisan serve --port=8001
```

**Migrations Fail**
```bash
# Check migration status
php artisan migrate:status

# Rollback and retry
php artisan migrate:rollback
php artisan migrate:fresh --seed
```

### Frontend Issues

**Port Already in Use (5173)**
- Vite will automatically use the next available port
- Check terminal output for the actual port being used

**Dependencies Installation Fails**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

**API Connection Issues**
- Ensure backend is running (Docker: http://localhost:8000, XAMPP: http://localhost:8000)
- Check browser console for CORS errors
- Verify API base URL in frontend configuration
- For Docker: Ensure containers are on the same network

**Build Errors**
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

## Environment Variables

### Backend (.env)

**Docker Setup:**
```env
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=eneba
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

**XAMPP Setup:**
```env
APP_ENV=local
APP_DEBUG=true
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=eneba
DB_USERNAME=root
DB_PASSWORD=
```

---

---

## Production Deployment

### Docker Production Deployment

The application is configured for deployment using Docker:

1. **Build production images:**
   ```bash
   docker-compose build
   ```

2. **Deploy to cloud platform:**
   - Push images to container registry (Docker Hub, AWS ECR, etc.)
   - Deploy using Docker Compose, Kubernetes, or platform-specific tools
   - Configure environment variables for production

3. **Environment setup:**
   - Set `APP_ENV=production` in backend
   - Configure production database credentials
   - Set up SSL/TLS certificates
   - Configure domain and DNS

### Manual Production Deployment

1. **Backend:**
   - Configure production `.env` with secure database credentials
   - Set `APP_ENV=production` and `APP_DEBUG=false`
   - Run `php artisan migrate` on production database
   - Use production web server (Nginx, Apache)
   - Set up process manager (Supervisor, systemd)

2. **Frontend:**
   - Build optimized bundle: `npm run build`
   - Deploy `dist/` folder to static hosting (Netlify, Vercel, S3)
   - Or serve from Nginx/Apache

---

## Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [Docker Documentation](https://docs.docker.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

### Project Documentation

- [DOCKER.md](DOCKER.md) – Comprehensive Docker setup guide
- [SETUP.md](SETUP.md) – Detailed local setup guide
- [back-end.instructions.md](back-end.instructions.md) – Backend development guide
- [front-end.instructions.md](front-end.instructions.md) – Frontend development guide
- [plan.instructions.md](plan.instructions.md) – Project architecture and planning

---
