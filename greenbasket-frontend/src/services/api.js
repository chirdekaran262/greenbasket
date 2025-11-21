import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  getAllProducts: () => api.get('/products'),
  getProductsByCategory: (category) => api.get(`/products?category=${category}`),
};

export const orderService = {
  createBulkOrder: (orderData) => api.post('/bulk-orders', orderData),
  getAllOrders: () => api.get('/bulk-orders'),
};

export default api;