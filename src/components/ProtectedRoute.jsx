import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute
 * @param {string} requiredRole  'user' | 'admin'  (default: 'user')
 */
const ProtectedRoute = ({ children, requiredRole = 'user' }) => {
  const { auth } = useAuth();
  const location = useLocation();

  // Not logged in at all → send to /login
  if (!auth) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Logged in but wrong role → send to /login
  if (auth.role !== requiredRole) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default ProtectedRoute;
