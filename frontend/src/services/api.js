import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request Interceptor: Attach JWT Token from localStorage only for authenticated routes
api.interceptors.request.use(
  (config) => {
    const isAuthRoute = config.url && (config.url.includes('/auth/login') || config.url.includes('/auth/register'));
    if (!isAuthRoute) {
      const token = localStorage.getItem('cf_token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle API responses and global error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const status = error.response ? error.response.status : null;

    if (status === 401) {
      console.warn('[CampusFlow API] 401 Unauthorized - Session expired or invalid token.');
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/register' && currentPath !== '/') {
        localStorage.removeItem('cf_token');
        localStorage.removeItem('cf_user');
        window.location.href = '/login';
      }
    } else if (status === 403) {
      console.error('[CampusFlow API] 403 Forbidden - Access Denied.');
    } else if (status === 503 || error.code === 'ERR_NETWORK') {
      console.error('[CampusFlow API] Backend service unavailable at http://localhost:8081. Ensure Spring Boot is running.');
    }

    return Promise.reject(error);
  }
);

export default api;
