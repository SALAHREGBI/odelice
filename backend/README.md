# Odelice Bakery Backend API

A complete Laravel 11 REST API backend for the Odelice bakery website.

## Features

- ✅ Authentication with Laravel Sanctum
- ✅ User roles (Admin/Client)
- ✅ Products Management (CRUD)
- ✅ Categories Management (CRUD)
- ✅ Orders System with status tracking
- ✅ Testimonials Management
- ✅ Settings Management
- ✅ Contact Form API
- ✅ Search, Filter, and Pagination
- ✅ Form Request Validation
- ✅ API Resource Transformers
- ✅ Admin Middleware Protection

## Requirements

- PHP 8.2+
- MySQL 5.7+ or MariaDB 10.3+
- Composer
- Laravel 11

## Installation

1. **Install dependencies:**
   ```bash
   composer install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Update `.env` file with your database credentials:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=odelice
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

4. **Run migrations:**
   ```bash
   php artisan migrate
   ```

5. **Seed database with demo data:**
   ```bash
   php artisan db:seed
   ```

6. **Start the development server:**
   ```bash
   php artisan serve
   ```

The API will be available at `http://localhost:8000/api`

## API Endpoints

### Authentication

#### Register
```
POST /api/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+212600000000",
  "password": "password",
  "password_confirmation": "password"
}
```

#### Login
```
POST /api/login
Body: {
  "email": "john@example.com",
  "password": "password"
}
```

#### Logout (Authenticated)
```
POST /api/logout
Headers: Authorization: Bearer {token}
```

#### Get Current User (Authenticated)
```
GET /api/me
Headers: Authorization: Bearer {token}
```

### Products (Public)

#### Get All Products
```
GET /api/products?category_id=1&search=cake&sort_by=price&sort_order=asc&per_page=15
```

#### Get Product by ID
```
GET /api/products/{id}
```

#### Search Products
```
GET /api/products/search?q=chocolate
```

#### Get Best Sellers
```
GET /api/products/best-sellers
```

### Products (Admin Only)

#### Create Product
```
POST /api/products
Headers: Authorization: Bearer {admin_token}
Body: {
  "category_id": 1,
  "name": "Chocolate Cake",
  "description": "Delicious chocolate cake",
  "price": 120.00,
  "image": "https://example.com/image.jpg",
  "stock": 50,
  "is_best_seller": true
}
```

#### Update Product
```
PUT /api/products/{id}
Headers: Authorization: Bearer {admin_token}
Body: {
  "name": "Updated Name",
  "price": 130.00
}
```

#### Delete Product
```
DELETE /api/products/{id}
Headers: Authorization: Bearer {admin_token}
```

### Categories

#### Get All Categories (Public)
```
GET /api/categories
```

#### Get Category by ID (Public)
```
GET /api/categories/{id}
```

#### Create Category (Admin Only)
```
POST /api/categories
Headers: Authorization: Bearer {admin_token}
Body: {
  "name": "Pastries",
  "description": "Traditional Moroccan pastries"
}
```

#### Update Category (Admin Only)
```
PUT /api/categories/{id}
Headers: Authorization: Bearer {admin_token}
```

#### Delete Category (Admin Only)
```
DELETE /api/categories/{id}
Headers: Authorization: Bearer {admin_token}
```

### Orders

#### Create Order (Authenticated)
```
POST /api/orders
Headers: Authorization: Bearer {token}
Body: {
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 3,
      "quantity": 1
    }
  ],
  "delivery_type": "delivery",
  "address": "123 Main Street",
  "phone": "+212600000000"
}
```

#### Get Orders (Authenticated)
```
GET /api/orders?status=pending&per_page=15
Headers: Authorization: Bearer {token}
```

#### Get Order by ID (Authenticated)
```
GET /api/orders/{id}
Headers: Authorization: Bearer {token}
```

#### Update Order Status (Admin Only)
```
PUT /api/orders/{id}/status
Headers: Authorization: Bearer {admin_token}
Body: {
  "status": "preparing"
}
```

Status options: `pending`, `preparing`, `delivering`, `delivered`

### Testimonials

#### Get All Testimonials (Public)
```
GET /api/testimonials
```

#### Create Testimonial (Admin Only)
```
POST /api/testimonials
Headers: Authorization: Bearer {admin_token}
Body: {
  "name": "John Doe",
  "comment": "Great bakery!",
  "rating": 5,
  "image": "https://example.com/image.jpg"
}
```

#### Delete Testimonial (Admin Only)
```
DELETE /api/testimonials/{id}
Headers: Authorization: Bearer {admin_token}
```

### Settings

#### Get All Settings (Public)
```
GET /api/settings
```

#### Get Setting by Key (Public)
```
GET /api/settings/{key}
```

#### Update Setting (Admin Only)
```
PUT /api/settings/{key}
Headers: Authorization: Bearer {admin_token}
Body: {
  "value": "New value"
}
```

### Contact

#### Send Contact Message (Public)
```
POST /api/contact
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I would like to place an order..."
}
```

## Demo Credentials

After running the seeder, you can use these credentials:

**Admin:**
- Email: `admin@odelice.com`
- Password: `password`

**Client:**
- Email: `ahmed@example.com`
- Password: `password`

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "message": "Success message",
  "data": { ... },
  "meta": { ... } // For paginated responses
}
```

### Error Response
```json
{
  "message": "Error message",
  "errors": { ... } // For validation errors
}
```

## Authentication

The API uses Laravel Sanctum for authentication. Include the token in the Authorization header:

```
Authorization: Bearer {your_token_here}
```

## Admin Access

Admin-only endpoints require:
1. Valid authentication token
2. User role must be `admin`

## Database Structure

- **users**: id, name, email, phone, password, role
- **categories**: id, name, description
- **products**: id, category_id, name, description, price, image, stock, is_best_seller
- **orders**: id, user_id, total_price, status, delivery_type, address, phone
- **order_items**: id, order_id, product_id, quantity, price
- **testimonials**: id, name, comment, rating, image
- **settings**: id, key, value

## Testing

You can test the API using tools like:
- Postman
- Insomnia
- cURL
- Any HTTP client

## License

This project is part of the Odelice bakery website.
