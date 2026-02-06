import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="auth-page">
      <div className="auth-container" style={{ textAlign: 'center' }}>
        <div className="auth-card">
          <div style={{ fontSize: '64px', marginBottom: '1rem' }}>🔍</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>404</h1>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Page Not Found</h2>
          <p style={{ marginBottom: '2rem' }}>
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/dashboard" className="btn btn-primary btn-block">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;