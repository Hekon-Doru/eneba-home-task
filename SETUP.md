# Eneba Home Task — Setup & Development Guide

## Overview

This project is a full-stack Eneba-style search results page built with:
- **Backend:** Laravel 11 + MariaDB (via XAMPP)
- **Frontend:** React 18 + TypeScript + TailwindCSS + Vite

## Quick Start

### Backend (Laravel)

1. **Navigate to backend directory**
   ```bash
   cd eneba-backend
   ```

2. **Install dependencies**
   ```bash
   composer install
   ```

3. **Configure environment**
   - Copy `.env.example` to `.env` if not exists
   - Update database credentials in `.env`:
     ```
     DB_CONNECTION=mysql
     DB_HOST=127.0.0.1
     DB_PORT=3306
     DB_DATABASE=eneba
     DB_USERNAME=root
     DB_PASSWORD=
     ```

4. **Generate application key**
   ```bash
   php artisan key:generate
   ```

5. **Run migrations and seed data**
   ```bash
   php artisan migrate:fresh --seed
   ```

6. **Start the development server**
   ```bash
   php artisan serve
   ```
   Backend will run at `http://localhost:8000`

### Frontend (React + Vite)

1. **Navigate to frontend directory**
   ```bash
   cd eneba-front-end
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Frontend will run at `http://localhost:5173` (or another port if 5173 is busy)

## API Endpoints

- `GET /api/products` - List products with pagination
  - Query params: `search`, `region`, `platform`, `min_price`, `max_price`, `per_page`
- `GET /api/products/{id}` - Single product
- `POST /api/wishlist` - Add to wishlist
  - Body: `{ "product_id": 1, "user_id": 1 }`
- `DELETE /api/wishlist/{id}` - Remove from wishlist

## Testing

### Manual Backend Testing

Test the API with curl or a tool like Postman:

```bash
# Get all products
curl http://localhost:8000/api/products

# Search products
curl "http://localhost:8000/api/products?search=neon"

# Filter by region
curl "http://localhost:8000/api/products?region=GLOBAL"

# Add to wishlist
curl -X POST http://localhost:8000/api/wishlist \
  -H "Content-Type: application/json" \
  -d '{"product_id": 1, "user_id": 1}'
```

### Frontend Testing

1. Open `http://localhost:5173` in your browser
2. Products should load automatically
3. Try searching for products in the search bar
4. Verify responsive layout at different screen sizes

## Troubleshooting

### Backend Issues

**Database connection errors:**
- Ensure MySQL/MariaDB is running in XAMPP
- Verify credentials in `.env`
- Check database exists: `CREATE DATABASE eneba_task;`

**Migration errors:**
- Run `php artisan migrate:fresh` to reset database
- Check PHP version: `php -v` (requires 8.2+)

### Frontend Issues

**Module not found errors:**
- Run `npm install` again
- Clear node_modules: `rm -rf node_modules && npm install`

**API connection errors:**
- Verify backend is running at `http://localhost:8000`
- Check browser console for CORS issues
- Update API_BASE in `src/hooks/useProducts.ts` if needed

**Tailwind styles not working:**
- Restart Vite dev server
- Check `tailwind.config.ts` content paths

## Project Structure

```
eneba-home-task/
├── eneba-backend/          # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   └── Models/
│   ├── database/
│   │   ├── factories/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
│       └── api.php
├── eneba-front-end/        # React + Vite
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── types/
│       └── utils/
└── *.instructions.md       # Documentation
```

## Features Implemented

### Backend
✅ Laravel API with RESTful endpoints
✅ Product model with search/filter scopes (title, region, platform, price range)
✅ Wishlist functionality (add/remove)
✅ Database migrations with proper indexes and foreign keys
✅ Product seeder with 50+ sample gaming products
✅ ProductController with pagination support
✅ WishlistController for wishlist management

### Frontend
✅ React 18 with TypeScript
✅ TailwindCSS with custom Eneba purple theme
✅ Responsive product grid (1-2-4 columns)
✅ Search functionality with useSearch hook
✅ Product fetching with useProducts hook
✅ Loading and error states
✅ Product cards with:
  - Cover images with aspect ratio
  - Platform badges
  - Pricing with discount display
  - Cashback information
  - Region tags
  - Wishlist counts
✅ Header with search bar
✅ Results metadata display

## Next Steps (Optional Enhancements)

- Add user authentication
- Implement pagination controls in frontend
- Add filters for region/platform in UI
- Implement add-to-wishlist button
- Add image lazy loading
- Write automated tests (PHPUnit, Vitest)
- Deploy to production
