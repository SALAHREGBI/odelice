# Odelice Bakery API - Complete Documentation

## Overview

This is a complete REST API backend for the Odelice bakery website built with Laravel 11, MySQL, and Laravel Sanctum for authentication.

## Base URL

```
http://localhost:8000/api
```

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer {token}
```

## Sample JSON Responses

### Register Response
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+212600000000",
    "role": "client",
    "created_at": "2025-11-15T12:00:00.000000Z"
  },
  "token": "1|abcdef123456..."
}
```

### Login Response
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+212600000000",
    "role": "client",
    "created_at": "2025-11-15T12:00:00.000000Z"
  },
  "token": "1|abcdef123456..."
}
```

### Product Response
```json
{
  "data": {
    "id": 1,
    "category_id": 1,
    "category": {
      "id": 1,
      "name": "Pastries",
      "description": "Traditional Moroccan pastries"
    },
    "name": "Briouat",
    "description": "Traditional Moroccan pastry filled with almonds and honey",
    "price": 25.0,
    "image": "https://example.com/image.jpg",
    "stock": 50,
    "is_best_seller": true,
    "created_at": "2025-11-15T12:00:00.000000Z",
    "updated_at": "2025-11-15T12:00:00.000000Z"
  }
}
```

### Products List (Paginated)
```json
{
  "data": [
    {
      "id": 1,
      "category_id": 1,
      "name": "Briouat",
      "price": 25.0,
      "stock": 50,
      "is_best_seller": true
    }
  ],
  "meta": {
    "current_page": 1,
    "last_page": 5,
    "per_page": 15,
    "total": 75
  }
}
```

### Order Response
```json
{
  "data": {
    "id": 1,
    "user_id": 2,
    "user": {
      "id": 2,
      "name": "Ahmed Benali",
      "email": "ahmed@example.com"
    },
    "total_price": 55.0,
    "status": "pending",
    "delivery_type": "pickup",
    "address": null,
    "phone": "+212611111111",
    "items": [
      {
        "id": 1,
        "product_id": 1,
        "product": {
          "id": 1,
          "name": "Briouat",
          "price": 25.0
        },
        "quantity": 2,
        "price": 25.0
      }
    ],
    "created_at": "2025-11-15T12:00:00.000000Z",
    "updated_at": "2025-11-15T12:00:00.000000Z"
  }
}
```

### Category Response
```json
{
  "data": {
    "id": 1,
    "name": "Pastries",
    "description": "Traditional Moroccan pastries and sweet treats",
    "created_at": "2025-11-15T12:00:00.000000Z",
    "updated_at": "2025-11-15T12:00:00.000000Z"
  }
}
```

### Testimonial Response
```json
{
  "data": {
    "id": 1,
    "name": "Youssef Amrani",
    "comment": "The best bakery in town!",
    "rating": 5,
    "image": "https://example.com/image.jpg",
    "created_at": "2025-11-15T12:00:00.000000Z",
    "updated_at": "2025-11-15T12:00:00.000000Z"
  }
}
```

### Settings Response
```json
{
  "data": {
    "address": "123 Avenue Mohammed V, Casablanca, Morocco",
    "phone": "+212 522 123 456",
    "whatsapp": "+212 600 123 456",
    "working_hours": "Monday - Saturday: 7:00 AM - 8:00 PM"
  }
}
```

### Error Response (Validation)
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": [
      "The email field is required."
    ],
    "password": [
      "The password must be at least 8 characters."
    ]
  }
}
```

### Error Response (Unauthorized)
```json
{
  "message": "Unauthorized. Admin access required."
}
```

## Complete Endpoint List

### Public Endpoints (No Authentication Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/products` | Get all products (with filters) |
| GET | `/api/products/{id}` | Get product by ID |
| GET | `/api/products/search?q=` | Search products |
| GET | `/api/products/best-sellers` | Get best seller products |
| GET | `/api/testimonials` | Get all testimonials |
| GET | `/api/settings` | Get all settings |
| GET | `/api/settings/{key}` | Get setting by key |
| POST | `/api/register` | Register new user |
| POST | `/api/login` | Login user |
| POST | `/api/contact` | Send contact message |

### Authenticated Endpoints (Requires Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/logout` | Logout user |
| GET | `/api/me` | Get current user |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders` | Get user's orders |
| GET | `/api/orders/{id}` | Get order by ID |

### Admin Only Endpoints (Requires Admin Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/{id}` | Update category |
| DELETE | `/api/categories/{id}` | Delete category |
| PUT | `/api/orders/{id}/status` | Update order status |
| POST | `/api/testimonials` | Create testimonial |
| DELETE | `/api/testimonials/{id}` | Delete testimonial |
| PUT | `/api/settings/{key}` | Update setting |

## Query Parameters

### Products List
- `category_id` - Filter by category
- `search` - Search by name
- `sort_by` - Sort field (`price` or `created_at`)
- `sort_order` - Sort direction (`asc` or `desc`)
- `per_page` - Items per page (default: 15)

### Orders List
- `status` - Filter by status (`pending`, `preparing`, `delivering`, `delivered`)
- `per_page` - Items per page (default: 15)

## Order Status Flow

1. `pending` - Order just created
2. `preparing` - Order is being prepared
3. `delivering` - Order is out for delivery
4. `delivered` - Order completed

## Delivery Types

- `pickup` - Customer picks up at store
- `delivery` - Order delivered to customer address

## Notes

- All prices are in decimal format (e.g., 25.00)
- All timestamps are in ISO 8601 format
- Pagination is available for list endpoints
- Admin users can access all endpoints
- Regular users can only access their own orders



