import { createContext, useContext, useEffect, useState } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from '../api/cart';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await getCart();
      setCart(response.data);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (productId, quantity = 1) => {
    try {
      const response = await addToCart(productId, quantity);
      setCart(response.data);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    }
  };

  const updateItem = async (productId, quantity) => {
    try {
      const response = await updateCartItem(productId, quantity);
      setCart(response.data);
    } catch (error) {
      console.error('Failed to update cart:', error);
      throw error;
    }
  };

  const removeItem = async (productId) => {
    try {
      const response = await removeFromCart(productId);
      setCart(response.data);
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      throw error;
    }
  };

  const clear = async () => {
    try {
      await clearCart();
      setCart({ items: [] });
    } catch (error) {
      console.error('Failed to clear cart:', error);
      throw error;
    }
  };

  const getTotalPrice = () => {
    return cart.items?.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0) || 0;
  };

  const getCartCount = () => {
    return cart.items?.reduce((count, item) => count + item.quantity, 0) || 0;
  };

  return (
    <CartContext.Provider value={{ cart, loading, addItem, updateItem, removeItem, clear, getTotalPrice, getCartCount, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
