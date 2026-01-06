// frontend/src/components/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'customer',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const { username, email, password, role } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', {
        username,
        email,
        password,
        role,
      });
      setMessage(res.data.message);
      setFormData({ username: '', email: '', password: '' ,role: 'customer' });
      navigate('/login');
    } catch (err) {
      console.error(err.response.data);
      setMessage(err.response.data.message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="register-form">
      <h2>Create Account</h2>
      {message && <p className="form-message">{message}</p>}
      <input
        type="text"
        placeholder="Username"
        name="username"
        value={username}
        onChange={onChange}
        required
        className="form-input"
      />
      <input
        type="email"
        placeholder="Email Address"
        name="email"
        value={email}
        onChange={onChange}
        required
        className="form-input"
      />
      <input
        type="password"
        placeholder="Password"
        name="password"
        value={password}
        onChange={onChange}
        required
        className="form-input"
      />
      {/* Add the role selection dropdown */}
      <select name="role" value={role} onChange={onChange} className="form-input">
        <option value="customer">Customer</option>
        <option value="staff">Staff</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit" className="form-button">Register</button>
    </form>
  );
}

export default Register;