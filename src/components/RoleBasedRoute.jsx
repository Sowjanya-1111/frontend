// frontend/src/components/RoleBasedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RoleBasedRoute = ({ children, requiredRole }) => {
  const { auth } = useAuth();

  if (!auth) {
    // If not logged in, redirect to login
    return <Navigate to="/login" />;
  }

  if (auth.user.role !== requiredRole) {
    // If logged in, but role doesn't match, you can redirect to an "unauthorized" page
    // or redirect them to their correct dashboard. Let's redirect to their dashboard.
    const userRole = auth.user.role;
    if (userRole === 'admin') return <Navigate to="/admin-dashboard" />;
    if (userRole === 'staff') return <Navigate to="/staff-dashboard" />;
    if (userRole === 'customer') return <Navigate to="/menu" />;
  }

  // If logged in and role matches, render the component
  return children;
};

export default RoleBasedRoute;