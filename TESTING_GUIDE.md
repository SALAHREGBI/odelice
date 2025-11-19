# 🧪 Testing Guide - Odelice Frontend & Backend

## Servers Running

### Backend API
- **URL**: http://localhost:8000
- **API Base**: http://localhost:8000/api
- **Status**: ✅ Running

### Frontend
- **URL**: http://localhost:3000
- **Status**: ✅ Running

## Quick API Tests

### 1. Test Public Endpoints

#### Get Products
```bash
curl http://localhost:8000/api/products
```

#### Get Categories
```bash
curl http://localhost:8000/api/categories
```

#### Get Best Sellers
```bash
curl http://localhost:8000/api/products/best-sellers
```

#### Get Testimonials
```bash
curl http://localhost:8000/api/testimonials
```

#### Get Settings
```bash
curl http://localhost:8000/api/settings
```

### 2. Test Authentication

#### Register a New User
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"phone\":\"+212600000000\",\"password\":\"password123\",\"password_confirmation\":\"password123\"}"
```

#### Login (Use Demo Credentials)
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@odelice.com\",\"password\":\"password\"}"
```

**Save the token from the response!**

#### Get Current User (Replace YOUR_TOKEN)
```bash
curl http://localhost:8000/api/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Test Admin Endpoints

#### Create Product (Admin Only)
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"category_id\":1,\"name\":\"Test Product\",\"description\":\"Test description\",\"price\":25.00,\"stock\":50,\"is_best_seller\":false}"
```

### 4. Test Orders

#### Create Order (Authenticated)
```bash
curl -X POST http://localhost:8000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"items\":[{\"product_id\":1,\"quantity\":2}],\"delivery_type\":\"pickup\",\"phone\":\"+212600000000\"}"
```

## Demo Credentials

### Admin Account
- **Email**: admin@odelice.com
- **Password**: password

### Client Accounts
- **Email**: ahmed@example.com
- **Password**: password
- **Email**: fatima@example.com
- **Password**: password

## Frontend Testing

1. **Open Browser**: Navigate to http://localhost:3000
2. **Test Pages**:
   - Home page: http://localhost:3000/
   - Menu: http://localhost:3000/menu
   - Cart: http://localhost:3000/cart
   - About: http://localhost:3000/about
   - Contact: http://localhost:3000/contact

## Browser Testing

### Test API in Browser Console

Open browser console (F12) and run:

```javascript
// Test products endpoint
fetch('http://localhost:8000/api/products')
  .then(res => res.json())
  .then(data => console.log('Products:', data));

// Test categories
fetch('http://localhost:8000/api/categories')
  .then(res => res.json())
  .then(data => console.log('Categories:', data));

// Test best sellers
fetch('http://localhost:8000/api/products/best-sellers')
  .then(res => res.json())
  .then(data => console.log('Best Sellers:', data));
```

## Postman Testing

1. Import `backend/postman_collection.json` into Postman
2. Set base URL variable: `http://localhost:8000/api`
3. Run the "Login" request first to get a token
4. The token will be automatically saved to collection variables
5. Test other endpoints

## Common Issues

### CORS Errors
- Backend CORS is configured for `localhost:3000`
- If using different port, update `SANCTUM_STATEFUL_DOMAINS` in `.env`

### Connection Refused
- Check if backend is running: `php artisan serve`
- Check if frontend is running: `npm run dev`
- Verify ports are not in use

### 404 Errors
- Ensure routes are registered: `php artisan route:list --path=api`
- Check API base URL is correct

### Authentication Errors
- Verify token is included in Authorization header
- Check token hasn't expired
- Ensure user has correct role for admin endpoints

## Next Steps

1. **Connect Frontend to Backend**: Update `useProducts.ts` to fetch from API
2. **Add Authentication**: Implement login/register in frontend
3. **Test Full Flow**: Create order from frontend
4. **Test Admin Panel**: Create admin dashboard

## Server Management

### Stop Servers
- Backend: Press `Ctrl+C` in backend terminal
- Frontend: Press `Ctrl+C` in frontend terminal

### Restart Servers
```bash
# Backend
cd backend
php artisan serve

# Frontend (in new terminal)
cd odelice
npm run dev
```

### Check Server Status
- Backend: http://localhost:8000/api/products
- Frontend: http://localhost:3000



