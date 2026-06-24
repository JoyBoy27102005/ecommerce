import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { CartProvider } from './contexts/CartContext.jsx';
import { PrivateRoute } from './components/PrivateRoute.jsx';
import { AdminRoute } from './components/AdminRoute.jsx';
import Layout from './components/Layout.jsx';
import UserLayout from './components/UserLayout.jsx';

// Auth pages
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

// User pages
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import OrderHistory from './pages/OrderHistory.jsx';
import Profile from './pages/Profile.jsx';

// Admin pages
import Dashboard from './pages/Dashboard.jsx';
import ManageProducts from './pages/ManageProducts.jsx';
import ManageCategories from './pages/ManageCategories.jsx';
import AdminOrders from './pages/AdminOrders.jsx';

// 404 page
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastContainer position="top-right" theme="colored" />
        <Routes>
          {/* User-facing routes */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
            <Route path="orders" element={<PrivateRoute><OrderHistory /></PrivateRoute>} />
            <Route path="profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          </Route>

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin routes */}
          <Route path="/" element={<Layout />}>
            <Route path="dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
            <Route path="products" element={<AdminRoute><ManageProducts /></AdminRoute>} />
            <Route path="categories" element={<AdminRoute><ManageCategories /></AdminRoute>} />
            <Route path="admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
