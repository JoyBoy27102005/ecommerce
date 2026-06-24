import axios from 'axios';

export const getCart = () => axios.get('/api/cart');

export const addToCart = (productId, quantity) =>
  axios.post('/api/cart/add', { productId, quantity });

export const updateCartItem = (productId, quantity) =>
  axios.put(`/api/cart/update/${productId}`, { quantity });

export const removeFromCart = (productId) =>
  axios.delete(`/api/cart/remove/${productId}`);

export const clearCart = () => axios.delete('/api/cart/clear');
