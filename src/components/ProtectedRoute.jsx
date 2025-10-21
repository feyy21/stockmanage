import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
const ProtectedRoute = ({
  children
}) => {
  const {
    currentUser
  } = useAuth();
  const location = useLocation();
  if (!currentUser) {
    return <Navigate to="/login" state={{
      from: location
    }} replace />;
  }
  // Check if the route is /users and the user is not an admin
  if (location.pathname === '/users' && currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};
export default ProtectedRoute;