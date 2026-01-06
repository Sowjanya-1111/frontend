// frontend/src/pages/RegisterPage.jsx
import React from 'react';
import Register from '../components/Register';
import logo from '../images/logoc.png'; // Import your logo
import './RegisterPage.css'; // We will create this CSS file next


function RegisterPage() {
  return (
    <div className="register-page-container">
      <div className="register-form-card">
        <img src={logo} alt="Canteen System Logo" className="register-logo" />
        <Register />
      </div>
    </div>
  );
}

export default RegisterPage;