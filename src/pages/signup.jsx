import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [formData, setFormData] = useState({
    shopName: '',
    email: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false); // State to track request status
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true); // DISABLE buttons immediately on click

    try {
      // Sending request to backend
      const response = await axios.post('/backend/auth/signup', formData);
      
      // Save JWT as access_token

      setSuccess('Account created! Redirecting to dashboard...');

      // Small delay so user sees the success message before moving
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      // Re-enable button if there is an error so user can fix it
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
      setLoading(false); 
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo">📦</div>
            <h1>Create Your Account</h1>
            <p>Start managing your inventory today</p>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="shopName">Shop Name</label>
              <input 
                type="text" 
                id="shopName" 
                className="form-input"
                placeholder="My Awesome Shop" 
                value={formData.shopName}
                onChange={handleChange}
                required 
                autoFocus 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="form-input"
                placeholder="you@example.com" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                className="form-input"
                placeholder="••••••••" 
                value={formData.password}
                onChange={handleChange}
                required 
                minLength="6" 
              />
            </div>

            {/* Button is disabled while loading is true */}
            <button 
              type="submit" 
              className="btn btn-primary btn-block"
              disabled={loading}
              style={{ 
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1 
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;