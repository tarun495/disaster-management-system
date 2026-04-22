import React, { createContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    console.log('=== AUTH CONTEXT INIT ===');
    console.log('Stored User:', storedUser);
    console.log('Stored Token:', storedToken);
    
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('Parsed User:', parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Failed to parse user data:', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      
      console.log('=== LOGIN SUCCESS ===');
      console.log('Full Response:', response);
      console.log('Response Data:', response.data);
      console.log('Response Data Keys:', Object.keys(response.data));
      
      // The backend returns { token, user }
      const token = response.data.token;
      const userData = response.data.user;
      
      console.log('Token:', token);
      console.log('User Data:', userData);
      
      if (!userData) {
        console.error('ERROR: User data is missing from response!');
        throw new Error('Invalid response from server');
      }
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', token);
      
      console.log('User and Token stored in localStorage');
      console.log('User state set to:', userData);
      
      return userData;
    } catch (error) {
      console.error('=== LOGIN ERROR ===');
      console.error('Error:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};