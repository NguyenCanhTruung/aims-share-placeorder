import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use Auth Context
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  // Initialize user from localStorage
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('aims_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      return null;
    }
  });

  // Save user to localStorage whenever it changes
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('aims_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('aims_user');
      }
    } catch (error) {
      console.error('Error saving user to localStorage:', error);
    }
  }, [user]);

  // Login function
  const login = async (username, password) => {
    try {
      const response = await axios.post('http://localhost:8080/api/v1/auth/login', {
        username,
        password
      });

      const userData = response.data;
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(
        error.response?.data || 'Invalid username or password'
      );
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('aims_user');
  };

  // Check if user is admin
  const isAdmin = () => {
    return user && user.role === 'ADMIN';
  };

  // Check if user is logged in
  const isAuthenticated = () => {
    return user !== null;
  };

  // Context value
  const value = {
    user,
    login,
    logout,
    isAdmin,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
