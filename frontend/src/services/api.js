import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginCall = async (username, password) => {
  const response = await api.post('login/', { username, password });
  return response.data;
};

export const fetchProducts = async () => {
  const response = await api.get('products/');
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post('products/', productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`products/${id}/`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`products/${id}/`);
  return response.data;
};

export const fetchDashboard = async () => {
  const response = await api.get('dashboard/');
  return response.data;
};

export default api;
