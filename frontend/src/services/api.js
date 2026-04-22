import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('API Error:', error.response);
    
    // Only redirect to login if it's actually an auth error
    // and not from the report submission
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      // Don't redirect if we're already on login or register page
      if (currentPath !== '/login' && currentPath !== '/register') {
        console.log('Unauthorized - Token might be expired');
        // You can handle this in the component instead of here
      }
    }
    
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getCurrentUser: () => API.get('/auth/me'),
};

// Report API
export const reportAPI = {
  create: (data) => API.post('/reports', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: (params) => API.get('/reports', { params }),
  getById: (id) => API.get(`/reports/${id}`),
  updateStatus: (id, data) => API.patch(`/reports/${id}/status`, data),
  delete: (id) => API.delete(`/reports/${id}`),
  assignRescueTeam: (id, data) => API.patch(`/reports/${id}/assign-team`, data),
};

// Statistics API
export const statsAPI = {
  getStats: () => API.get('/stats'),
};

export default API;