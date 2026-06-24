import axios from 'axios';

export const getAllProducts = () => axios.get('/api/products');

export const getProductById = (id) => axios.get(`/api/products/${id}`);

export const getCategories = () => axios.get('/api/categories');

export const searchProducts = (query) =>
  axios.get(`/api/products?search=${query}`);

export const filterByCategory = (categoryId) =>
  axios.get(`/api/products?categoryId=${categoryId}`);
