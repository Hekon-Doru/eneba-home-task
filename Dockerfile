# ============================================
# Multi-stage Dockerfile for Eneba Full Stack App
# Combines React Frontend + Laravel Backend
# ============================================

# ============================================
# Stage 1: Build Frontend (React + Vite)
# ============================================
FROM node:20-alpine AS frontend-build

WORKDIR /app/frontend

# Copy frontend package files
COPY eneba-front-end/package*.json ./

# Install frontend dependencies
RUN npm ci

# Copy frontend source code
COPY eneba-front-end/ ./

# Build the frontend application
RUN npm run build

# ============================================
# Stage 2: Setup Backend (Laravel + PHP)
# ============================================
FROM php:8.2-fpm-alpine AS backend-setup

WORKDIR /var/www/backend

# Install system dependencies
RUN apk add --no-cache \
    git \
    curl \
    libpng-dev \
    libjpeg-turbo-dev \
    libwebp-dev \
    freetype-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip \
    postgresql-dev \
    nginx \
    supervisor

# Configure and install GD extension
RUN docker-php-ext-configure gd \
    --with-freetype \
    --with-jpeg \
    --with-webp

# Install PHP extensions
RUN docker-php-ext-install pdo_pgsql pgsql mbstring exif pcntl bcmath gd

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy backend application files
COPY eneba-backend/ ./

# Copy production environment file
COPY eneba-backend/.env.production .env

# Install PHP dependencies (skip scripts to avoid errors before .env is configured)
RUN composer install --optimize-autoloader --no-dev --no-scripts

# Set permissions for Laravel
RUN chown -R www-data:www-data /var/www/backend \
    && chmod -R 755 /var/www/backend/storage \
    && chmod -R 755 /var/www/backend/bootstrap/cache

# ============================================
# Stage 3: Final Production Image
# ============================================
FROM php:8.2-fpm-alpine

WORKDIR /var/www

# Install runtime dependencies
RUN apk add --no-cache \
    postgresql-dev \
    libpng \
    libjpeg-turbo \
    libwebp \
    freetype \
    oniguruma \
    libxml2 \
    nginx \
    supervisor \
    curl \
    bash

# Install development dependencies for PHP extensions
RUN apk add --no-cache --virtual .build-deps \
    libpng-dev \
    libjpeg-turbo-dev \
    libwebp-dev \
    freetype-dev \
    oniguruma-dev \
    libxml2-dev

# Configure and install GD extension
RUN docker-php-ext-configure gd \
    --with-freetype \
    --with-jpeg \
    --with-webp

# Install PHP extensions
RUN docker-php-ext-install pdo_pgsql pgsql mbstring exif pcntl bcmath gd

# Remove build dependencies to reduce image size
RUN apk del .build-deps

# Copy backend from build stage
COPY --from=backend-setup /var/www/backend /var/www/backend

# Copy frontend build from build stage
COPY --from=frontend-build /app/frontend/dist /usr/share/nginx/html

# Create nginx configuration for combined app
RUN mkdir -p /etc/nginx/http.d && \
    rm -f /etc/nginx/http.d/default.conf

# Create nginx config
COPY <<EOF /etc/nginx/http.d/default.conf
server {
    listen 8080;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Frontend - serve static files
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Backend API - proxy to PHP-FPM
    location /api {
        alias /var/www/backend/public;
        try_files \$uri \$uri/ @laravel;
        
        location ~ \.php$ {
            fastcgi_pass 127.0.0.1:9000;
            fastcgi_index index.php;
            fastcgi_param SCRIPT_FILENAME /var/www/backend/public/index.php;
            include fastcgi_params;
            fastcgi_param PATH_INFO \$fastcgi_path_info;
        }
    }
    
    location @laravel {
        fastcgi_pass 127.0.0.1:9000;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME /var/www/backend/public/index.php;
        fastcgi_param SCRIPT_NAME /index.php;
        include fastcgi_params;
        fastcgi_param PATH_INFO \$uri;
        fastcgi_param QUERY_STRING \$query_string;
    }

    # Serve Laravel public assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        root /var/www/backend/public;
        try_files \$uri @frontend;
    }

    location @frontend {
        root /usr/share/nginx/html;
        try_files \$uri \$uri/ /index.html;
    }

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
}
EOF

# Configure PHP-FPM to listen on 127.0.0.1:9000
RUN sed -i 's/listen = 127.0.0.1:9000/listen = 127.0.0.1:9000/' /usr/local/etc/php-fpm.d/www.conf || \
    sed -i 's/listen = \/run\/php-fpm.sock/listen = 127.0.0.1:9000/' /usr/local/etc/php-fpm.d/www.conf || \
    echo "listen = 127.0.0.1:9000" >> /usr/local/etc/php-fpm.d/www.conf

# Create supervisor configuration
RUN mkdir -p /etc/supervisor/conf.d
COPY <<EOF /etc/supervisor/conf.d/supervisord.conf
[supervisord]
nodaemon=true
user=root
logfile=/var/log/supervisor/supervisord.log
pidfile=/var/run/supervisord.pid

[program:php-fpm]
command=php-fpm -F
autostart=true
autorestart=true
stderr_logfile=/var/log/php-fpm.err.log
stdout_logfile=/var/log/php-fpm.out.log

[program:nginx]
command=nginx -g 'daemon off;'
autostart=true
autorestart=true
stderr_logfile=/var/log/nginx.err.log
stdout_logfile=/var/log/nginx.out.log
EOF

# Create log directories
RUN mkdir -p /var/log/supervisor /var/log/nginx /var/www/backend/storage/logs

# Create SQLite database directory and setup Laravel
RUN mkdir -p /var/www/backend/database && \
    touch /var/www/backend/database/database.sqlite && \
    mkdir -p /var/www/backend/storage/framework/{sessions,views,cache} && \
    mkdir -p /var/www/backend/storage/logs && \
    chown -R www-data:www-data /var/www/backend/database /var/www/backend/storage /var/www/backend/bootstrap/cache && \
    chmod -R 775 /var/www/backend/database /var/www/backend/storage /var/www/backend/bootstrap/cache

# Create initialization script that runs before supervisor
RUN echo '#!/bin/sh' > /usr/local/bin/init-laravel.sh && \
    echo 'cd /var/www/backend' >> /usr/local/bin/init-laravel.sh && \
    echo 'php artisan migrate --force 2>&1 || echo "Migrations skipped"' >> /usr/local/bin/init-laravel.sh && \
    echo 'php artisan db:seed --force 2>&1 || echo "Seeding skipped"' >> /usr/local/bin/init-laravel.sh && \
    echo 'exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf' >> /usr/local/bin/init-laravel.sh && \
    chmod +x /usr/local/bin/init-laravel.sh

# Expose port 8080 (Fly.io requirement)
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s \
    CMD curl -f http://localhost:8080/ || exit 1

# Start with init script that runs migrations then supervisor
CMD ["/usr/local/bin/init-laravel.sh"]
