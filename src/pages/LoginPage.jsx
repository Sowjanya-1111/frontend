// frontend/src/pages/LoginPage.jsx
import React from 'react';
import Login from '../components/Login';
import logo from '../images/logoc.png';
import './LoginPage.css'; // We will create this new CSS file

function LoginPage() {
  return (
    <div className="login-page-container">
      <div className="login-form-card">
        <img src={logo} alt="Canteen System Logo" className="login-logo" />
        <Login />
      </div>
    </div>
  );
}

export default LoginPage;