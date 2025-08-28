/**
 * Authentication utility functions for token management and user session
 */

// Save auth token to localStorage
export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

// Remove auth token from localStorage
export const removeToken = () => {
  localStorage.removeItem('token');
};

// Get auth token from localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getToken();
};

// Save user data to localStorage
export const saveUser = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

// Get user data from localStorage
export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Remove user data from localStorage
export const removeUser = () => {
  localStorage.removeItem('user');
};

// Clear all auth data (logout)
export const clearAuth = () => {
  removeToken();
  removeUser();
};