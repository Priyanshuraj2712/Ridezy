import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export const API = axios.create({ baseURL: BASE });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
