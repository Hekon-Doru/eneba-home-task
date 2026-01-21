# Eneba Home Task – Full-Stack Application

A full-stack Eneba-style search results page built with **Laravel 11** and **React 18** + TypeScript. Features a product search interface with filtering, pagination, and wishlist management.

## Project Overview

- **Backend:** Laravel 11 + MariaDB (via XAMPP)
- **Frontend:** React 18 + TypeScript + TailwindCSS + Vite
- **Development Environment:** Windows XAMPP

## Prerequisites

Before getting started, ensure you have the following installed:

- **PHP 8.2+** (via XAMPP)
- **Composer** (PHP package manager)
- **Node.js 18+** and **npm** (for frontend)
- **XAMPP** (Apache + MariaDB)

## Quick Start

### 1. Backend Setup (Laravel)

#### Navigate to backend directory
```bash
cd eneba-backend
```

#### Install dependencies
```bash
composer install
```

#### Configure environment
Create or update the `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=eneba
DB_USERNAME=root
DB_PASSWORD=
```

> **Note:** Default XAMPP MariaDB credentials are often `root` with no password.

#### Generate application key
```bash
php artisan key:generate
```

#### Run migrations and seed database
```bash
php artisan migrate:fresh --seed
```

This will:
- Create all database tables
- Populate the database with sample products and users

#### Start backend development server
```bash
php artisan serve
```

The backend will be available at **`http://localhost:8000`**

---

### 2. Frontend Setup (React + Vite)

#### Open a new terminal and navigate to frontend directory
```bash
cd eneba-front-end
```

#### Install dependencies
```bash
npm install
```

#### Start development server
```bash
npm run dev
```

The frontend will typically run at **`http://localhost:5173`** (or another port if 5173 is in use)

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

## Development Workflow

### Running both servers simultaneously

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

#### Reset database with fresh data
```bash
cd eneba-backend
php artisan migrate:fresh --seed
```

#### Access database via MariaDB
Use any MySQL client (e.g., phpMyAdmin via XAMPP) to connect:
- **Host:** 127.0.0.1
- **Port:** 3306
- **Database:** eneba
- **User:** root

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

### Backend Issues

**Database Connection Error**
- Ensure XAMPP MariaDB is running
- Verify `.env` database credentials match XAMPP setup
- Check that the `eneba` database exists

**Port Already in Use (8000)**
```bash
# Use a different port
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
- Check terminal output for the actual port

**Dependencies Installation Fails**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -r node_modules
npm install
```

**API Connection Issues**
- Ensure backend is running on `http://localhost:8000`
- Check browser console for CORS errors
- Verify the frontend API base URL in configuration

---

## Environment Setup (Windows XAMPP)

### Starting Services

1. Open XAMPP Control Panel
2. Click **Start** next to Apache
3. Click **Start** next to MySQL (MariaDB)

### Verifying Setup

```bash
# Check PHP version
php -v

# Check Composer installation
composer --version

# Check Node.js
node -v
npm -v
```

---

## Production Deployment

For production deployment:

1. **Backend:**
   - Configure production `.env` with database credentials
   - Set `APP_ENV=production`
   - Run `php artisan migrate` on production server
   - Use a production web server (Nginx, Apache with proper configuration)

2. **Frontend:**
   - Build optimized bundle: `npm run build`
   - Deploy `dist/` folder to static hosting or serve from backend

---

## Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

---

## License

This project is part of the Eneba Home Task portfolio project.

---

## Support

For issues or questions, refer to the instruction files:
- `SETUP.md` – Detailed setup guide
- `back-end.instructions.md` – Backend development guide
- `front-end.instructions.md` – Frontend development guide
- `plan.instructions.md` – Project architecture and planning
