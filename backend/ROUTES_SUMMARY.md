# API Routes Summary

## All 26 Registered Routes

### Public Routes (No Authentication)

| Method | Route | Controller | Description |
|--------|-------|------------|-------------|
| GET | `/api/categories` | CategoryController@index | Get all categories |
| GET | `/api/products` | ProductController@index | Get all products |
| GET | `/api/products/{id}` | ProductController@show | Get product by ID |
| GET | `/api/products/search` | ProductController@search | Search products |
| GET | `/api/products/best-sellers` | ProductController@bestSellers | Get best sellers |
| GET | `/api/testimonials` | TestimonialController@index | Get all testimonials |
| GET | `/api/settings` | SettingController@index | Get all settings |
| GET | `/api/settings/{key}` | SettingController@show | Get setting by key |
| POST | `/api/register` | AuthController@register | Register new user |
| POST | `/api/login` | AuthController@login | Login user |
| POST | `/api/contact` | ContactController@store | Send contact message |

### Authenticated Routes (Requires Token)

| Method | Route | Controller | Description |
|--------|-------|------------|-------------|
| POST | `/api/logout` | AuthController@logout | Logout user |
| GET | `/api/me` | AuthController@me | Get current user |
| POST | `/api/orders` | OrderController@store | Create order |
| GET | `/api/orders` | OrderController@index | Get user's orders |
| GET | `/api/orders/{id}` | OrderController@show | Get order by ID |

### Admin Only Routes (Requires Admin Token)

| Method | Route | Controller | Description |
|--------|-------|------------|-------------|
| POST | `/api/products` | ProductController@store | Create product |
| PUT | `/api/products/{id}` | ProductController@update | Update product |
| DELETE | `/api/products/{id}` | ProductController@destroy | Delete product |
| POST | `/api/categories` | CategoryController@store | Create category |
| PUT | `/api/categories/{id}` | CategoryController@update | Update category |
| DELETE | `/api/categories/{id}` | CategoryController@destroy | Delete category |
| PUT | `/api/orders/{id}/status` | OrderController@updateStatus | Update order status |
| POST | `/api/testimonials` | TestimonialController@store | Create testimonial |
| DELETE | `/api/testimonials/{id}` | TestimonialController@destroy | Delete testimonial |
| PUT | `/api/settings/{key}` | SettingController@update | Update setting |

## Route Groups

### Public Routes
- No authentication required
- Accessible to everyone
- Used for browsing products, categories, testimonials

### Authenticated Routes
- Requires valid Sanctum token
- User can access their own data
- Used for user-specific operations

### Admin Routes
- Requires valid Sanctum token
- Requires admin role
- Used for management operations

## Middleware Stack

1. **API Middleware**: CORS handling
2. **auth:sanctum**: Token authentication
3. **admin**: Role-based access control (admin only)

## Route Verification

To verify all routes are registered:

```bash
php artisan route:list --path=api
```

This will show all 26 API routes with their methods, paths, and controllers.



