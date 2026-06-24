# E-Store Extension Guide

This document outlines all the new files and features added to transform the admin-only E-Store into a complete e-commerce platform.

## New Backend Files

### Models

1. **`backend/models/Cart.js`**
   - Stores shopping cart data for authenticated users
   - Fields: userId, items (array with productId, quantity, price)
   - Used for managing cart state in database

2. **`backend/models/Order.js`**
   - Stores customer orders
   - Fields: userId, items, totalAmount, orderStatus, shippingAddress, paymentMethod
   - Tracks order history and status (pending, processing, shipped, delivered)

### Routes

3. **`backend/routes/cart.js`**
   - `GET /api/cart` - Retrieve user's cart
   - `POST /api/cart/add` - Add item to cart
   - `PUT /api/cart/update/:productId` - Update item quantity
   - `DELETE /api/cart/remove/:productId` - Remove item from cart
   - `DELETE /api/cart/clear` - Empty entire cart
   - All endpoints require JWT authentication

4. **`backend/routes/orders.js`**
   - `POST /api/orders/place` - Create new order from cart
   - `GET /api/orders/my-orders` - Get user's order history
   - `GET /api/orders/:id` - Get order details
   - `GET /api/orders` - Get all orders (admin only)
   - `PUT /api/orders/:id` - Update order status (admin only)

### Updates

5. **`backend/server.js`** (UPDATED)
   - Added cart routes import and registration
   - Added orders routes import and registration

## New Frontend Files

### API Modules

1. **`frontend/src/api/cart.js`**
   - API client functions for cart operations
   - Functions: getCart, addToCart, updateCartItem, removeFromCart, clearCart
   - Uses axios for HTTP requests

2. **`frontend/src/api/orders.js`**
   - API client functions for order operations
   - Functions: placeOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus

3. **`frontend/src/api/products.js`** (NEW)
   - API client functions for product browsing
   - Functions: getAllProducts, getProductById, getCategories, searchProducts, filterByCategory

### Contexts

1. **`frontend/src/contexts/CartContext.jsx`** (NEW)
   - Global state management for shopping cart
   - Provides: cart state, addItem, updateItem, removeItem, clear, getTotalPrice, getCartCount
   - Integrates with backend cart API

### Components

1. **`frontend/src/components/ProductCard.jsx`** (NEW)
   - Reusable product display component
   - Shows product image, name, price, stock, category
   - Add to cart button with quantity selection

2. **`frontend/src/components/Navbar.jsx`** (NEW)
   - Main navigation bar for e-commerce site
   - Features: search bar, cart icon with count badge, user menu dropdown
   - Links to Home, Shop, Admin Dashboard (for admins), Profile, Orders
   - Login/Register buttons for unauthenticated users

3. **`frontend/src/components/UserLayout.jsx`** (NEW)
   - Layout wrapper for customer-facing pages
   - Includes Navbar and footer
   - Provides main content area for user pages

4. **`frontend/src/components/AdminRoute.jsx`** (NEW)
   - Route protection component for admin-only pages
   - Redirects non-admins to home page and unauthenticated users to login
   - Works similarly to PrivateRoute but adds role checking

### Pages

1. **`frontend/src/pages/Home.jsx`** (NEW)
   - Landing page with hero banner
   - Featured categories section (6 categories)
   - Featured products section (8 products)
   - Call-to-action buttons to shop

2. **`frontend/src/pages/Shop.jsx`** (NEW)
   - Product listing page with filtering
   - Search functionality by product name/description
   - Category filter dropdown
   - Displays product count and grid of ProductCard components

3. **`frontend/src/pages/ProductDetails.jsx`** (UPDATED)
   - Replaced admin-only view with customer view
   - Shows product details with add to cart functionality
   - Quantity selector with + and - buttons
   - Stock availability indication

4. **`frontend/src/pages/Cart.jsx`** (NEW)
   - Shopping cart view
   - Table showing all cart items with images
   - Quantity adjustment buttons
   - Remove item functionality
   - Order summary with subtotal, shipping, total
   - Checkout form with shipping address and payment method
   - Clear cart button

5. **`frontend/src/pages/OrderHistory.jsx`** (NEW)
   - Shows user's past orders
   - Displays order ID, date, total, status, item count
   - Expandable order details showing items and shipping address
   - Order status badges with color coding

6. **`frontend/src/pages/AdminOrders.jsx`** (NEW)
   - Admin page for managing customer orders
   - Lists all orders with customer names and totals
   - Order status dropdown to update status
   - Shows order date and item count
   - Admin-only route protection

### Updated Files

1. **`frontend/src/App.jsx`** (UPDATED)
   - Added CartProvider wrapper around entire app
   - Restructured routes into two main sections:
     - User routes (under UserLayout): Home, Shop, Product Details, Cart, Orders, Profile
     - Admin routes (under Layout): Dashboard, Products, Categories, Orders
   - Imported all new pages and components
   - Added AdminRoute protection for admin pages

2. **`frontend/index.html`** (UPDATED)
   - Added Bootstrap Icons CDN for cart icon and other UI elements

3. **`frontend/src/components/Layout.jsx`** (UPDATED)
   - Added "Orders" link to admin navigation menu
   - Links to `/admin/orders` page

## Key Differences from Admin Dashboard

### User-Facing Experience
- **Home Page**: Hero banner and featured products/categories
- **Browse Products**: Shop page with search and filter by category
- **Cart Management**: Full shopping cart with checkout
- **Order Tracking**: View order history and status
- **Navigation**: Top navbar with cart icon and user menu

### Admin Experience (Preserved)
- **Dashboard**: Product/category/user statistics
- **Product Management**: CRUD operations for products
- **Category Management**: CRUD operations for categories
- **Order Management**: View all orders and update status
- **Separate Layout**: Admin pages use different layout than user pages

## Authentication & Authorization

- **Public Pages**: Home, Shop, Product Details, Login, Register
- **Protected User Pages**: Cart, Orders, Profile (require login)
- **Protected Admin Pages**: Dashboard, Products, Categories, Orders (require admin role)
- **Role-Based**: Admin route checks `user.role === 'admin'`

## Data Flow

1. **Shopping**: User browses → adds to cart → cart stored in DB and local state
2. **Checkout**: User fills shipping info → order created → cart cleared
3. **Admin**: Admin views orders → can update status → user sees update in order history

## Database Changes

- New Cart collection for tracking shopping carts
- New Order collection for order history and management
- Products and Categories remain unchanged from admin system

## Environment Setup

No new environment variables needed - uses existing:
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `PORT` - Backend server port (default 5000)

## Testing Flow

1. Register as regular user → Browse shop → Add products to cart → Checkout
2. Login as admin (seeded: admin@estore.com/admin123) → Manage orders
3. User can view order history, admin can update order status