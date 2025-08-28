import { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services';
import { isAuthenticated, getUser } from '../utils/authUtils';

// Create auth context
const AuthContext = createContext();

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      if (isAuthenticated()) {
        // Get user from localStorage
        const userData = getUser();
        setUser(userData);
        
        // Optionally fetch fresh user data from API
        // const response = await authService.getProfile();
        // if (response.success) {
        //   setUser(response.data);
        // }
      }
      setLoading(false);
    };
    
    checkAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    
    const response = await authService.login(credentials);
    
    if (response.success) {
      setUser(getUser()); // Get user from localStorage after login
      setLoading(false);
      return { success: true };
    } else {
      setError(response.error);
      setLoading(false);
      return { success: false, error: response.error };
    }
  };

  // Logout function
  const logout = () => {
    authService.logout();
    setUser(null);
    return { success: true };
  };

  // Context value
  const value = {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;