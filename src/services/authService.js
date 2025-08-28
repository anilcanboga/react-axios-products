import axiosInstance from '../utils/axiosInstance';
import { saveToken, saveUser, clearAuth } from '../utils/authUtils';

/**
 * Authentication service for handling login, logout and user operations
 */
const authService = {
  /**
   * Login user with email and password
   * @param {Object} credentials - User credentials
   * @param {string} credentials.email - User email
   * @param {string} credentials.password - User password
   * @returns {Promise} - Promise with user data and token
   */
  login: async (credentials) => {
    try {
      const response = await axiosInstance.post('/auth/login', credentials);
      const { access_token, refresh_token } = response.data;
      
      // Save token to localStorage
      saveToken(access_token);
      
      // For this example, we'll just save a simple user object
      // In a real app, you might want to fetch user details in a separate call
      saveUser({
        email: credentials.email,
        isLoggedIn: true,
      });
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  },
  
  /**
   * Logout user and clear auth data
   */
  logout: () => {
    clearAuth();
    return { success: true };
  },
  
  /**
   * Get current user profile
   * @returns {Promise} - Promise with user profile data
   */
  getProfile: async () => {
    try {
      const response = await axiosInstance.get('/auth/profile');
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to get profile',
      };
    }
  },
};

export default authService;