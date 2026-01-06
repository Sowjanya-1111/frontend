// frontend/src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Render different nav links based on user role
  const renderNavLinks = () => {
    if (!auth) {
      // Public links for non-logged-in users
      return (
        <>
          <li className="nav-item">
            <Link to="/login" className="nav-link">Login</Link>
          </li>
          <li className="nav-item">
            <Link to="/register" className="nav-link">Register</Link>
          </li>
        </>
      );
    }

    // Links for logged-in users, based on their role
    switch (auth.user.role) {
      case 'admin':
        return (
          <>
            <li className="nav-item"><Link to="/admin-dashboard" className="nav-link">Dashboard</Link></li>
            <li className="nav-item"><Link to="/admin/users" className="nav-link">User Management</Link></li>
            <li className="nav-item"><Link to="/admin/menu" className="nav-link">Menu Management</Link></li>
            <li className="nav-item"><Link to="/admin/orders" className="nav-link">Order Management</Link></li>
          </>
        );
      case 'staff':
        return (
          <>
            <li className="nav-item"><Link to="/staff-dashboard" className="nav-link">Dashboard</Link></li>
            <li className="nav-item"><Link to="/staff/orders" className="nav-link">Orders</Link></li>
          </>
        );
      case 'customer':
        return (
          <>
            <li className="nav-item"><Link to="/menu" className="nav-link">Menu</Link></li>
            <li className="nav-item"><Link to="/customer/orders" className="nav-link">My Orders</Link></li>
            <li className="nav-item"><Link to="/customer/profile" className="nav-link">Profile</Link></li>
          </>
        );
      default:
        return null; // Or a fallback
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Canteen System
      </Link>
      <ul className="navbar-nav">
        {renderNavLinks()}
        {auth && (
          <li className="nav-item">
            <button onClick={handleLogout} className="navbar-logout-btn">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;