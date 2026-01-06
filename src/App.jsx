// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import StaffDashboardPage from './pages/StaffDashboardPage';
import UserManagementPage from './pages/UserManagementPage';
import MenuManagementPage from './pages/MenuManagementPage'; // Import the new Menu Management page
import MenuPage from './pages/MenuPage';
import PrivateRoute from './components/PrivateRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Protected Role-Based Routes */}
          <Route 
            path="/admin-dashboard" 
            element={
              <RoleBasedRoute requiredRole="admin">
                <AdminDashboardPage />
              </RoleBasedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <RoleBasedRoute requiredRole="admin">
                <UserManagementPage />
              </RoleBasedRoute>
            } 
          />
          <Route 
            path="/admin/menu" 
            element={
              <RoleBasedRoute requiredRole="admin">
                <MenuManagementPage />
              </RoleBasedRoute>
            } 
          />
          <Route 
            path="/staff-dashboard" 
            element={
              <RoleBasedRoute requiredRole="staff">
                <StaffDashboardPage />
              </RoleBasedRoute>
            } 
          />
          <Route 
            path="/menu" 
            element={
              <RoleBasedRoute requiredRole="customer">
                <MenuPage />
              </RoleBasedRoute>
            } 
          />

          {/* Fallback for root or old dashboard path */}
          <Route path="/" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;