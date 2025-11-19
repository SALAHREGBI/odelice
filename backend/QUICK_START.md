# 🚀 Quick Start Guide

Get your Odelice backend running in 5 minutes!

## Prerequisites Check

```bash
php -v        # Should be 8.2+
composer -v   # Should be installed
mysql --version  # Should be 5.7+
```

## Step 1: Install Dependencies

```bash
cd backend
composer install
```

## Step 2: Setup Environment

```bash
cp .env.example .env
php artisan key:generate
```

## Step 3: Configure Database

Edit `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=odelice
DB_USERNAME=root
DB_PASSWORD=your_password
```

Create the database:

```sql
CREATE DATABASE odelice CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Step 4: Run Migrations & Seed

```bash
php artisan migrate
php artisan db:seed
```

## Step 5: Start Server

```bash
php artisan serve
```

## ✅ You're Ready!

API is now running at: **http://localhost:8000/api**

### Quick Test

```bash
# Test public endpoint
curl http://localhost:8000/api/products

# Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@odelice.com","password":"password"}'
```

### Demo Credentials

**Admin:**
- Email: `admin@odelice.com`
- Password: `password`

**Client:**
- Email: `ahmed@example.com`
- Password: `password`

## 📚 Next Steps

1. **Import Postman Collection**: `postman_collection.json`
2. **Read Documentation**: 
   - `README.md` - Overview
   - `API_DOCUMENTATION.md` - Full API reference
   - `SETUP_GUIDE.md` - Detailed setup
3. **Connect Frontend**: Use `http://localhost:8000/api` as base URL

## 🐛 Troubleshooting

**Database connection error?**
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

**Routes not working?**
```bash
php artisan route:clear
php artisan config:clear
```

**Need to reset database?**
```bash
php artisan migrate:fresh --seed
```

## 📞 Need Help?

Check the detailed guides:
- `SETUP_GUIDE.md` - Complete setup instructions
- `API_DOCUMENTATION.md` - API endpoint details
- `PROJECT_SUMMARY.md` - Project overview



