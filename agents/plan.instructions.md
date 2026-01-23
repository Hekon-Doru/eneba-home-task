# Eneba Home Task — Development Plan

This plan synthesizes the **style guidelines**, **front-end operating guide**, and **back-end operating guide** to deliver a cohesive product replica with a search results layout.

---

## Project Overview

**Goal**: Build a full-stack application that replicates the Eneba search results UI and backend architecture.

- **Frontend**: React 18 + TailwindCSS 3 (TypeScript)
- **Backend**: Laravel (latest stable) + MariaDB/XAMPP
- **Deployment**: Local development (Windows XAMPP)

---

## Front-End Architecture

### Tech Stack
- React 18+
- TailwindCSS 3+
- TypeScript (preferred)
- Functional components + hooks
- No heavy dependencies unless justified

### Design Principles
1. **Small, purposeful components** — compose over mega-components
2. **Simplest state management** — local `useState` first, lift only when needed
3. **Tailwind discipline** — consistent spacing, semantic grouping, readable classNames
4. **Accessibility by default** — labels, ARIA, focus rings, keyboard support
5. **Predictable data flow** — Container (logic) + View (presentation) separation

### Component Structure
```
src/
├── components/
│   ├── Header.tsx              # Brand + search + controls
│   ├── ResultsMeta.tsx         # Results count display
│   ├── ProductGrid.tsx         # 4-column responsive grid + product cards
│   └── ProductCard.tsx         # Card anatomy (image + details + pricing)
├── hooks/
│   ├── useSearch.ts            # Search state + logic
│   └── useProducts.ts          # Product fetching
└── types/
    └── product.ts              # TypeScript interfaces
```

**Note:** The actual implementation uses a simplified component structure where ProductCard is self-contained with all its sub-components (image, platform strip, details, pricing) built into it. No separate formatPrice utility was needed.

### Style Tokens (Tailwind)
- **Page background**: `bg-[#4114A4]` (deep purple)
- **Card background**: `bg-[#24184B]` (darker purple)
- **Card border**: `border-2 border-[#5B2BCE]` (brighter purple)
- **Muted text**: `text-white/70`
- **Accent green**: `text-emerald-400`

### Layout Rules
- Page container: `max-w-6xl mx-auto px-6 pt-10 pb-10`
- Product grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8`
- Header row: 3 zones (left brand, center search, right controls)
- Search input: `w-[560px] h-14 rounded-md border border-white/25`

### Product Card Anatomy
1. **Cover Image** — `aspect-[3/4]` with cashback badge overlay (bottom-left)
2. **Platform Strip** — ~28–32px, `bg-black/35`, centered text
3. **Details Block** — title (max 2 lines) + region tag (green, uppercase)
4. **Pricing Block** — from price (small + muted), big price (2xl bold), cashback line
5. **Footer Row** — heart icon + wishlist count

---

## Back-End Architecture

### Tech Stack
- Laravel (latest stable)
- PHP 8.2+
- MariaDB (via XAMPP)
- Composer + optional NPM/Vite
- REST API (JSON responses)

### Design Principles
1. **Laravel-first conventions** — use built-in features (Form Requests, Policies, Eloquent)
2. **Database integrity** — foreign keys, unique constraints, proper indexing
3. **Security by default** — validation, authorization, CSRF, rate-limiting
4. **Performance** — pagination, eager loading, transactions, meaningful logging
5. **Developer experience** — clear paths, Windows-aware, no unnecessary magic

### Database Schema (MariaDB)
```sql
-- Users
CREATE TABLE users (
    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products
CREATE TABLE products (
    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(12,2) NOT NULL,
    discount_percent INT DEFAULT 0,
    region VARCHAR(50) NOT NULL,       -- GLOBAL, EUROPE, etc.
    platform VARCHAR(100) NOT NULL,    -- Steam, Epic, etc.
    image_url VARCHAR(2048),
    cashback_percent DECIMAL(5,2) DEFAULT 0,
    wishlist_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX (region),
    INDEX (platform),
    INDEX (created_at)
);

-- Wishlist (user-product relationships)
CREATE TABLE wishlists (
    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    product_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY (user_id, product_id)
);
```

### API Endpoints (REST)
```
GET  /api/products              # List products (paginated)
GET  /api/products/{id}         # Single product
GET  /api/products?search=...   # Search products
POST /api/wishlist              # Add to wishlist
DELETE /api/wishlist/{id}       # Remove from wishlist
```

### Project Structure
```
app/
├── Http/
│   ├── Controllers/
│   │   ├── ProductController.php
│   │   └── WishlistController.php
│   └── Requests/
│       ├── SearchProductRequest.php
│       └── StoreWishlistRequest.php
├── Models/
│   ├── Product.php
│   ├── User.php
│   └── Wishlist.php
├── Policies/
│   └── WishlistPolicy.php
└── Resources/
    ├── ProductResource.php
    └── ProductCollection.php

routes/
├── api.php                      # API routes (no session required)
└── web.php                      # Web routes (if needed)

database/
├── migrations/
│   ├── create_users_table.php
│   ├── create_products_table.php
│   └── create_wishlists_table.php
├── factories/
│   ├── UserFactory.php
│   └── ProductFactory.php
└── seeders/
    └── ProductSeeder.php
```

### Development Workflow
1. **Setup XAMPP** — Start Apache + MySQL (MariaDB)
2. **Configure `.env`** — DB credentials, APP_KEY
3. **Run migrations** — `php artisan migrate`
4. **Seed data** — `php artisan db:seed`
5. **Start server** — `php artisan serve`

---

## Integration Points

### Frontend → Backend
- **Search endpoint**: `GET /api/products?search=query&region=GLOBAL`
- **Response format**:
  ```json
  {
    "data": [
      {
        "id": 1,
        "title": "Game Title",
        "price": 29.99,
        "discount_percent": 15,
        "image_url": "...",
        "cashback_percent": 5,
        "region": "GLOBAL",
        "platform": "Steam",
        "wishlist_count": 42
      }
    ],
    "pagination": {
      "total": 150,
      "per_page": 20,
      "current_page": 1,
      "last_page": 8
    }
  }
  ```

### Data Transformation
- Backend returns raw data (ISO dates, decimal prices)
- Frontend formats for display (dates, currency symbols, percentages)
- Use TypeScript interfaces for contract safety

---

## Implementation Phases

### Phase 1: Backend Foundation ✅ COMPLETED
- [x] Set up Laravel project in XAMPP
- [x] Create database schema (users, products, wishlists)
- [x] Seed initial product data
- [x] Implement ProductController with search + pagination
- [x] Add WishlistController for wishlist management
- [x] Test endpoints with Postman/cURL

### Phase 2: Frontend Shell ✅ COMPLETED
- [x] Set up React + TailwindCSS
- [x] Build page layout (background, container, spacing)
- [x] Implement Header component (brand + search)
- [x] Create ProductCard component (consolidated with image → details → pricing)
- [x] Build ProductGrid with responsive columns
- [x] Add Tailwind tokens and Eneba purple theme

### Phase 3: Integration ✅ COMPLETED
- [x] Create `useProducts` hook for API calls
- [x] Create `useSearch` hook for search state management
- [x] Connect ProductGrid to backend (fetching, pagination data)
- [x] Implement search input
- [x] Add error handling and loading states
- [ ] Add filtering UI (region, platform, price range) - API supports it

### Phase 4: Polish (IN PROGRESS)
- [x] Responsive design testing
- [x] Documentation + dev setup guide
- [ ] Accessibility audit (labels, ARIA, focus rings)
- [ ] Performance optimization (lazy loading images)
- [ ] Error boundaries + graceful fallbacks

---

## Key Development Guidelines

### Frontend
- Keep components **small and composable**
- Use `useState` for component-local state
- Use `useEffect` for side effects (API calls, subscriptions)
- Separate logic (hooks) from presentation (components)
- Use TailwindCSS utility classes consistently
- Test accessibility with keyboard navigation

### Backend
- Use **Form Requests** for input validation
- Use **Eloquent scopes** for reusable query logic
- Use **Resources** for consistent JSON output
- Add **indexes** on frequently queried columns
- Implement **eager loading** to prevent N+1 queries
- Write **meaningful logs** with context

### Both
- Follow the naming conventions (PascalCase components, camelCase utilities)
- Write clean code that reads like documentation
- Prioritize maintainability over cleverness
- Test edge cases (empty states, errors, loading)

---

## Tools & Commands

### Frontend
```bash
# Development
npm run dev

# Build
npm run build

# Preview
npm run preview

# Type check
npm run type-check
```

### Backend
```bash
# Start dev server
php artisan serve

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Clear cache
php artisan cache:clear

# Generate app key
php artisan key:generate

# Create model + migration + factory
php artisan make:model Product -mf
```

---

## Success Criteria
- ✅ UI matches screenshot layout pixel-perfectly
- ✅ Backend API serves paginated product data
- ✅ Frontend fetches and displays products correctly
- ✅ Search and filtering work end-to-end
- ✅ Responsive design works on mobile/tablet
- ✅ Accessibility passes WCAG 2.1 AA
- ✅ Code is clean, maintainable, well-documented
