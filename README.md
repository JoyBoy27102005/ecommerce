# E-Store Management System

A complete MERN stack admin dashboard and e-commerce platform with admin product/category management and customer shopping features.

## Features

### Admin Features
- React + Vite frontend
- Bootstrap 5 admin dashboard UI
- JWT authentication with protected routes
- Category CRUD with image uploads
- Product CRUD with category selection and image uploads
- Order management and status tracking
- User management

### Customer Features
- Home page with featured products and categories
- Product shop with search and category filtering
- Product detail pages
- Shopping cart with add/remove/update quantity
- Checkout and order placement
- Order history tracking
- User profile management

### Backend
- Express server with Node.js
- MongoDB Atlas with Mongoose
- JWT authentication
- Multer file upload support
- Cart management API
- Order management API
- Role-based access control (admin/user)

## Project Structure

- `backend/` - Express API server
- `frontend/` - React Vite application

## Setup Instructions

### Backend

1. Open a terminal in `backend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`
4. Set environment variables:
   ```bash
   PORT=5000
   MONGO_URI=<your_mongodb_atlas_uri>
   JWT_SECRET=<your_jwt_secret>
   ```
5. Seed sample data:
   ```bash
   npm run seed
   ```
6. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend

1. Open a terminal in `frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend app:
   ```bash
   npm run dev
   ```

### Default URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

## Default Credentials (After Seeding)

- Admin: `admin@estore.com` / `admin123` (role: admin)
- User: `user@estore.com` / `user123` (role: user)

## User Routes

- `/` - Home page with featured products
- `/shop` - Shop with all products, search, and category filter
- `/product/:id` - Product detail page
- `/cart` - Shopping cart
- `/orders` - Order history
- `/profile` - User profile
- `/login` - Login page
- `/register` - Register page

## Admin Routes

- `/dashboard` - Admin dashboard with statistics
- `/products` - Manage products (CRUD)
- `/categories` - Manage categories (CRUD)
- `/admin/orders` - Manage customer orders

## Backend API Routes

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/update/:productId` - Update cart item quantity (protected)
- `DELETE /api/cart/remove/:productId` - Remove item from cart (protected)
- `DELETE /api/cart/clear` - Clear entire cart (protected)

### Orders
- `POST /api/orders/place` - Place order (protected)
- `GET /api/orders/my-orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id` - Update order status (admin only)

## Notes

- Uploaded images are stored in `backend/uploads`
- The frontend is configured to proxy API requests to the backend
- Cart and user data are stored in MongoDB
- JWT tokens are stored in localStorage on the client
- Both customer and admin interfaces share the same backend API
