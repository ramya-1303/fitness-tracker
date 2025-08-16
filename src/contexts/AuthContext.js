import React, { createContext, useContext, useState, useEffect } from 'react';
import { migrateUserData } from '../utils/userStorage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on app load
    const storedToken = localStorage.getItem('fittracker_token');
    const storedUser = localStorage.getItem('fittracker_user');
    
    if (storedToken && storedUser) {
      const userData = JSON.parse(storedUser);
      setToken(storedToken);
      setUser(userData);
      // Migrate existing data to user-specific keys on login
      migrateUserData(userData.email);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call - in real app, this would be an actual API
      const mockUser = {
        id: 1,
        email: email,
        name: email.split('@')[0],
        avatar: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face`
      };

      // Create a mock JWT token
      const mockToken = btoa(JSON.stringify({
        userId: mockUser.id,
        email: mockUser.email,
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      }));

      setUser(mockUser);
      setToken(mockToken);
      
      localStorage.setItem('fittracker_token', mockToken);
      localStorage.setItem('fittracker_user', JSON.stringify(mockUser));
      
      // Migrate existing data to user-specific keys on login
      migrateUserData(mockUser.email);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (name, email, password) => {
    try {
      // Simulate API call
      const mockUser = {
        id: Date.now(),
        email: email,
        name: name,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face`
      };

      const mockToken = btoa(JSON.stringify({
        userId: mockUser.id,
        email: mockUser.email,
        exp: Date.now() + (24 * 60 * 60 * 1000)
      }));

      setUser(mockUser);
      setToken(mockToken);
      
      localStorage.setItem('fittracker_token', mockToken);
      localStorage.setItem('fittracker_user', JSON.stringify(mockUser));
      
      // Migrate existing data to user-specific keys on registration
      migrateUserData(mockUser.email);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('fittracker_token');
    localStorage.removeItem('fittracker_user');
    // Note: User data (workouts, goals, etc.) remains in localStorage with user-specific keys
  };

  const isAuthenticated = () => {
    return !!token && !!user;
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    isAuthenticated,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
