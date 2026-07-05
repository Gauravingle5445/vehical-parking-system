import React, { useState } from 'react';
import api from './api'; 
import { useNavigate, Link } from 'react-router-dom';
import "../Styling/stylingforparking.css"; // Ensure this path is correct
import {notification} from "./ShowNotification.jsx"
const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false)
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const response = await api.post('/api/login/', credentials);
      localStorage.setItem('token', response.data.token);
      navigate('/');
      window.location.reload(); 
    } catch (err) {
      notification("Login Failed: " + (err.response?.data?.error || "Invalid username or password"));
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <div className="auth-page">
      <div className="compact-card">
        <div className="card-header">
          <h3>Welcome Back</h3>
          <p>Login to your account</p>
        </div>
        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <input 
              className="small-input"
              type="text" 
              placeholder="Username" 
              onChange={e => setCredentials({...credentials, username: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <input 
              className="small-input"
              type="password" 
              placeholder="Password" 
              onChange={e => setCredentials({...credentials, password: e.target.value})} 
              required 
            />
          </div>
          <button className="btn-auth-compact" type="submit" disabled={loading}>
            {loading ?'Processing...':"Login"}
          </button>
        </form>
        <p className="auth-switch">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;