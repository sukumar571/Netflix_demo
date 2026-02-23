/**
 * Context Folder
 * 
 * This folder contains React Context providers for global state management.
 * Context API is used here to avoid prop drilling and manage authentication
 * state across the entire application.
 * 
 * AuthContext.jsx - Manages user authentication state, login/logout functionality
 */

import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the authentication context
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the application and provides authentication state to all children
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check for existing user session on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('netflix_user');
    const storedUsers = localStorage.getItem('netflix_users');
    
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('netflix_user');
      }
    }
    
    // Initialize users array if it doesn't exist
    if (!storedUsers) {
      localStorage.setItem('netflix_users', JSON.stringify([]));
    }
    
    setLoading(false);
  }, []);

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} - Is email valid
   */
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Validate password (minimum 6 characters)
   * @param {string} password - Password to validate
   * @returns {boolean} - Is password valid
   */
  const validatePassword = (password) => {
    return password.length >= 6;
  };

  /**
   * Register a new user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} - Result object with success status and message
   */
  const signup = (email, password) => {
    // Validate email
    if (!validateEmail(email)) {
      return { success: false, message: 'Please enter a valid email address' };
    }

    // Validate password
    if (!validatePassword(password)) {
      return { success: false, message: 'Password must be at least 6 characters long' };
    }

    // Get existing users
    const storedUsers = localStorage.getItem('netflix_users');
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return { success: false, message: 'An account with this email already exists' };
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In a real app, this should be hashed
      createdAt: new Date().toISOString()
    };

    // Save user to users array
    users.push(newUser);
    localStorage.setItem('netflix_users', JSON.stringify(users));

    // Auto-login after signup
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem('netflix_user', JSON.stringify(userWithoutPassword));

    return { success: true, message: 'Account created successfully!' };
  };

  /**
   * Login existing user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} - Result object with success status and message
   */
  const login = (email, password) => {
    // Validate email
    if (!validateEmail(email)) {
      return { success: false, message: 'Please enter a valid email address' };
    }

    // Validate password
    if (!password) {
      return { success: false, message: 'Please enter your password' };
    }

    // Get existing users
    const storedUsers = localStorage.getItem('netflix_users');
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    // Create user object without password
    const { password: _, ...userWithoutPassword } = user;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem('netflix_user', JSON.stringify(userWithoutPassword));

    return { success: true, message: 'Login successful!' };
  };

  /**
   * Logout current user
   */
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('netflix_user');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    validateEmail,
    validatePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to use authentication context
 * @returns {Object} - Authentication context value
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
