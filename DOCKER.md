# Docker Setup Guide

This guide explains how to build and run the Eneba Home Task application using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose installed on your system

## Project Structure

The Docker setup includes:
- **PostgreSQL database** (postgres:16-alpine)
- **Laravel backend** (PHP 8.2-FPM)
- **React frontend** (Node 20 + Nginx)

## Quick Start

### 1. Build and Start All Services

```bash
docker-compose up -d --build
```

This command will:
- Build the backend and frontend Docker images
- Start the PostgreSQL database
- Run migrations and seed the database
- Start the Laravel backend on port 8000
- Start the React frontend on port 80

### 2. Access the Application

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000/api
- **Database**: localhost:5432

## Docker Commands

### Start services
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Rebuild services
```bash
docker-compose up -d --build
```

### Stop and remove all containers, networks, and volumes
```bash
docker-compose down -v
```

## Individual Service Management

### Backend Commands

```bash
# Access backend container shell
docker exec -it eneba-backend sh

# Run migrations
docker exec -it eneba-backend php artisan migrate

# Seed database
docker exec -it eneba-backend php artisan db:seed

# Clear cache
docker exec -it eneba-backend php artisan cache:clear
```

### Database Commands

```bash
# Access PostgreSQL
docker exec -it eneba-db psql -U postgres -d eneba

# Backup database
docker exec eneba-db pg_dump -U postgres eneba > backup.sql

# Restore database
cat backup.sql | docker exec -i eneba-db psql -U postgres -d eneba
```

## Environment Variables

The backend service uses these environment variables (configured in docker-compose.yml):
- `APP_ENV=production`
- `APP_DEBUG=false`
- `DB_CONNECTION=pgsql`
- `DB_HOST=db`
- `DB_PORT=5432`
- `DB_DATABASE=eneba`
- `DB_USERNAME=postgres`
- `DB_PASSWORD=postgres`

## Development vs Production

For development, you may want to:
1. Use volume mounting for live code changes
2. Set `APP_DEBUG=true`
3. Use `APP_ENV=local`

For production:
1. Update database credentials
2. Set `APP_DEBUG=false`
3. Use `APP_ENV=production`
4. Configure proper secrets management

## Troubleshooting

### Port conflicts
If ports 80, 8000, or 5432 are already in use, modify the port mappings in `docker-compose.yml`:

```yaml
ports:
  - "8080:80"  # Change frontend port
  - "8001:8000"  # Change backend port
  - "5433:5432"  # Change database port
```

### Permission issues
If you encounter permission issues with Laravel storage or cache:

```bash
docker exec -it eneba-backend chmod -R 775 storage bootstrap/cache
docker exec -it eneba-backend chown -R www-data:www-data storage bootstrap/cache
```

### Database connection issues
Ensure the database service is fully started before the backend attempts to connect:

```bash
docker-compose up -d db
# Wait a few seconds
docker-compose up -d backend frontend
```

## Network Architecture

All services communicate through the `eneba-network` bridge network:
- Frontend (nginx) proxies API requests to the backend
- Backend connects to the database using the service name `db`
- Services are isolated from the host network except for exposed ports

## Volumes

Persistent data is stored in Docker volumes:
- `postgres_data`: Database files
- `backend_vendor`: PHP dependencies (for faster rebuilds)
