// frontend/src/components/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const { email, password } = formData;

  // Get the login function from our AuthContext
  const { login } = useAuth();
  // Get the navigate function from react-router-dom to redirect the user
  const navigate = useNavigate();

  // This function updates the state when the user types in the input fields
  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // This function is called when the form is submitted
  const onSubmit = async e => {
    e.preventDefault(); // Prevents the form from reloading the page
    try {
      // Make a POST request to our backend login endpoint
      const res = await axios.post('http://localhost:5000/api/users/login', {
        email,
        password,
      });

      // Use the login function from our context to update global state and localStorage
      login(res.data.token, res.data.user);
      
      setMessage('Login successful!');
      
      // *** THIS IS THE NEW PART: REDIRECT BASED ON USER ROLE ***
      const userRole = res.data.user.role;
      if (userRole === 'admin') {
        navigate('/admin-dashboard');
      } else if (userRole === 'staff') {
        navigate('/staff-dashboard');
      } else {
        navigate('/menu'); // Default for 'customer'
      }

    } catch (err) {
      // If there's an error (e.g., wrong password), show the error message
      console.error(err.response.data);
      setMessage(err.response.data.message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="login-form">
      <h2>Login to Your Account</h2>
      {message && <p className="form-message">{message}</p>} {/* Display the success or error message */}
      <input
        type="email"
        placeholder="Email Address"
        name="email"
        value={email}
        onChange={onChange}
        required
        className="form-input" // Added for styling
      />
      <input
        type="password"
        placeholder="Password"
        name="password"
        value={password}
        onChange={onChange}
        required
        className="form-input" // Added for styling
      />
      <button type="submit" className="form-button">Login</button> {/* Added for styling */}
    </form>
  );
}

export default Login;