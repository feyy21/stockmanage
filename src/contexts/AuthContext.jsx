import React, { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { hashPassword, verifyPassword } from '../utils/security';
import { getUsers, addAuditLog } from '../utils/mockData';
const AuthContext = createContext(null);
export const AuthProvider = ({
  children
}) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // Check for saved user session on load
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
      } catch (error) {
        console.error('Failed to parse saved user', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
    // Set up inactivity timer
    let inactivityTimer;
    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (localStorage.getItem('currentUser')) {
          toast.info('Session expired due to inactivity');
          logout();
        }
      }, 30 * 60 * 1000); // 30 minutes
    };
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keypress', resetTimer);
    resetTimer();
    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keypress', resetTimer);
      clearTimeout(inactivityTimer);
    };
  }, []);
  const login = async (username, password) => {
    const users = getUsers();
    const user = users.find(u => u.username === username);
    if (!user) {
      throw new Error('User not found');
    }
    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }
    const userWithoutPassword = {
      ...user
    };
    delete userWithoutPassword.password;
    setCurrentUser(userWithoutPassword);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    addAuditLog({
      action: 'Login',
      details: `User ${username} logged in`,
      userId: user.id,
      timestamp: new Date()
    });
    return userWithoutPassword;
  };
  const logout = () => {
    if (currentUser) {
      addAuditLog({
        action: 'Logout',
        details: `User ${currentUser.username} logged out`,
        userId: currentUser.id,
        timestamp: new Date()
      });
    }
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };
  const value = {
    currentUser,
    login,
    logout,
    isAdmin: currentUser?.role === 'admin',
    isStaff: currentUser?.role === 'staff'
  };
  return <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>;
};
export const useAuth = () => {
  return useContext(AuthContext);
};