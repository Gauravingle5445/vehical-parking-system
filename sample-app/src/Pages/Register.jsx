import React, { useState } from 'react';
import api from './api'; // Ensure this path is correct
import { useNavigate, Link } from 'react-router-dom';
import {notification} from "./ShowNotification.jsx"
const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false)
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      // 1. Send the data to your backend
      await api.post('/api/register/', formData);
      
      // 2. Alert the user (optional, but good for feedback)
      notification("Account created successfully! Redirecting to login.");
      
      // 3. Redirect to the login page
      navigate('/login');
    } catch (err) {
      // Handle errors (e.g., username already taken)
      const errorData = err.response?.data;
      let errorMsg = "Registration failed. Please check your details.";
      if (errorData) {
        if (typeof errorData === 'string') {
          errorMsg = errorData;
        } else if (errorData.error) {
          // Matches your custom backend response: { "error": "message" }
          errorMsg = errorData.error;
        } else if (errorData.username) {
          // Matches DRF default: { "username": ["This username is already taken."] }
          errorMsg = Array.isArray(errorData.username) ? errorData.username[0] : errorData.username;
        } else if (errorData.email) {
          errorMsg = Array.isArray(errorData.email) ? errorData.email[0] : errorData.email;
        } else {
          // Fallback for other field errors
          const firstKey = Object.keys(errorData)[0];
          errorMsg = `${firstKey}: ${errorData[firstKey]}`;
        }
      }

      notification(errorMsg);
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <div className="auth-page">
      <div className="compact-card">
        <h3>Join Smart Parking</h3>
        <form onSubmit={handleRegister}>
          <input 
            className="small-input"
            type="text" 
            placeholder="Username" 
            // Better to use a name-based handler for scalability
            onChange={e => setFormData({...formData, username: e.target.value})} 
            required 
          />
          <input 
            className="small-input"
            type="email" 
            placeholder="Email" 
            onChange={e => setFormData({...formData, email: e.target.value})} 
            required 
          />
          <input 
            className="small-input"
            type="password" 
            placeholder="Password" 
            onChange={e => setFormData({...formData, password: e.target.value})} 
            required 
          />
          <button className="btn-auth-compact" type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Sign Up'}
          </button>
        </form>
        <p className="auth-switch">
          Have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};
export default Register;