import axios from 'axios';
import { toast } from 'react-toastify';

// Base URL for all API requests
const BASE_URL = 'https://api.escuelajs.co/api/v1';

// Create axios instance with default configs
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;
    
    if (response) {
      // Handle different error status codes
      switch (response.status) {
        case 400:
          toast.error('Bad request');
          break;
        case 401:
          toast.error('Unauthorized - Please login again');
          localStorage.removeItem('token');
          // Redirect to login page if needed
          // window.location.href = '/login';
          break;
        case 403:
          toast.error('Forbidden - You don\'t have permission');
          break;
        case 404:
          toast.error('Resource not found');
          break;
        case 500:
          toast.error('Server error - Please try again later');
          break;
        default:
          toast.error('Something went wrong');
      }
    } else {
      // Network errors or server not responding
      toast.error('Network error - Please check your connection');
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;