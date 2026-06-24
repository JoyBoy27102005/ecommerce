import axios from 'axios';

export const placeOrder = (shippingAddress, paymentMethod) =>
  axios.post('/api/orders/place', { shippingAddress, paymentMethod });

export const getMyOrders = () => axios.get('/api/orders/my-orders');

export const getOrderById = (id) => axios.get(`/api/orders/${id}`);

export const getAllOrders = () => axios.get('/api/orders');

export const updateOrderStatus = (id, orderStatus) =>
  axios.put(`/api/orders/${id}`, { orderStatus });
