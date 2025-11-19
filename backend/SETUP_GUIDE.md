# Odelice Backend - Complete Setup Guide

## Prerequisites

- PHP 8.2 or higher
- Composer
- MySQL 5.7+ or MariaDB 10.3+
- Node.js (optional, for frontend)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd backend
composer install
```

### 2. Environment Configuration

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

### 3. Database Configuration

Edit the `.env` file and update your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=odelice
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### 4. Create Database

Create a MySQL database named `odelice` (or your preferred name):

```sql
CREATE DATABASE odelice CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Run Migrations

```bash
php artisan migrate
```

This will create all the necessary tables:
- users
- categories
- products
- orders
- order_items
- testimonials
- settings
- personal_access_tokens (for Sanctum)

### 6. Seed Database

Populate the database with demo data:

```bash
php artisan db:seed
```

This creates:
- 1 admin user
- 2 client users
- 5 categories
- 10 products
- 4 testimonials
- 4 settings
- 3 sample orders

### 7. Configure Mail (Optional)

For the contact form to work, configure mail settings in `.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@odelice.com
MAIL_FROM_NAME="${APP_NAME}"
```

### 8. Start Development Server

```bash
php artisan serve
```

The API will be available at: `http://localhost:8000`

API endpoints: `http://localhost:8000/api`

## Testing the API

### Using cURL

#### Register a new user:
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+212600000000",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@odelice.com",
    "password": "password"
  }'
```

#### Get products:
```bash
curl http://localhost:8000/api/products
```

#### Get products with filters:
```bash
curl "http://localhost:8000/api/products?category_id=1&sort_by=price&sort_order=asc"
```

### Using Postman

1. Import the API collection (see `postman_collection.json` if available)
2. Set the base URL: `http://localhost:8000/api`
3. For authenticated requests, add the token in the Authorization header:
   - Type: Bearer Token
   - Token: `{your_token_here}`

## Demo Credentials

After seeding, you can use:

**Admin Account:**
- Email: `admin@odelice.com`
- Password: `password`

**Client Accounts:**
- Email: `ahmed@example.com`
- Password: `password`
- Email: `fatima@example.com`
- Password: `password`

## Frontend Integration

### CORS Configuration

The API is configured to accept requests from:
- `localhost:3000` (React default)
- `localhost:5173` (Vite default)
- `127.0.0.1:8000`

To add more domains, update `SANCTUM_STATEFUL_DOMAINS` in `.env`:

```env
SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,localhost:5173,127.0.0.1,127.0.0.1:8000
```

### Frontend API Base URL

Set your frontend API base URL to:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

### Example Frontend Request

```javascript
// Login
const response = await fetch('http://localhost:8000/api/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@odelice.com',
    password: 'password'
  })
});

const data = await response.json();
const token = data.token;

// Use token for authenticated requests
const productsResponse = await fetch('http://localhost:8000/api/products', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
});
```

## Troubleshooting

### Database Connection Error

- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

### Migration Errors

- Drop all tables and re-run migrations:
  ```bash
  php artisan migrate:fresh
  php artisan db:seed
  ```

### Token Not Working

- Check if token is included in Authorization header
- Verify token hasn't expired
- Ensure `auth:sanctum` middleware is applied

### CORS Issues

- Check `SANCTUM_STATEFUL_DOMAINS` in `.env`
- Verify frontend URL matches configured domains
- Clear config cache: `php artisan config:clear`

### 500 Internal Server Error

- Check Laravel logs: `storage/logs/laravel.log`
- Enable debug mode in `.env`: `APP_DEBUG=true`
- Run: `php artisan config:clear` and `php artisan cache:clear`

## Production Deployment

### Before Deploying:

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false` in `.env`
3. Generate optimized autoloader: `composer install --optimize-autoloader --no-dev`
4. Cache configuration: `php artisan config:cache`
5. Cache routes: `php artisan route:cache`
6. Cache views: `php artisan view:cache`

### Security Checklist:

- [ ] Change default admin password
- [ ] Use strong database passwords
- [ ] Enable HTTPS
- [ ] Configure proper CORS domains
- [ ] Set secure session configuration
- [ ] Review file permissions
- [ ] Set up proper backup strategy

## Additional Commands

### Clear All Caches:
```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Reset Database:
```bash
php artisan migrate:fresh --seed
```

### Create New Admin User:
```bash
php artisan tinker
```
Then in tinker:
```php
User::create([
    'name' => 'New Admin',
    'email' => 'newadmin@odelice.com',
    'password' => Hash::make('secure_password'),
    'role' => 'admin'
]);
```

## Support

For issues or questions, refer to:
- `README.md` - General API documentation
- `API_DOCUMENTATION.md` - Complete API reference
- Laravel Documentation: https://laravel.com/docs



