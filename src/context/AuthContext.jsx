import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAdmin(parsedUser.role === 'ADMIN');
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  // Register user
  const register = async (userData) => {
  try {
    const response = await authAPI.register(userData);
    console.log('Registration response:', response.data);
    
    const { message } = response.data;
    
    // Check if registration was successful
    if (message && message.includes('already')) {
      toast.error(message);
      return { success: false, message };
    }
    
    // Return success without auto-login
    toast.success(message || 'Registration successful! Please login.');
    return { success: true, message: 'Registration successful! Please login.' };
  } catch (error) {
    console.error('Registration error:', error);
    const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Registration failed';
    toast.error(errorMessage);
    return { success: false, message: errorMessage };
  }
};

  // Login user
  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      console.log('Login response:', response.data);
      
      const { token, id, name, email: userEmail, phone, role, message } = response.data;
      
      // Check if login was successful
      if (message && message.includes('Invalid')) {
        toast.error(message);
        return { success: false, message };
      }
      
      // Store user data and token
      const userInfo = { id, name, email: userEmail, phone, role };
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userInfo));
      
      setUser(userInfo);
      setIsAdmin(role === 'ADMIN');
      
      toast.success(message || 'Login successful!');
      return { success: true, user: userInfo, isAdmin: role === 'ADMIN' };
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Login failed';
      toast.error(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  // Logout user
  const logout = () => {
    authAPI.logout();
    setUser(null);
    setIsAdmin(false);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    isAdmin,
    loading,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};