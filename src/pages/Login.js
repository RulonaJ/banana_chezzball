import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const { user, login, adminCredentials } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={location.state?.from?.pathname || '/'} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await login(email, password);
      navigate(location.state?.from?.pathname || '/');
    } catch (caughtError) {
      setError(caughtError.message || 'Unable to log in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-label choco">Login Page</div>

      <section className="auth-page">
        <div className="auth-card">
          <div className="auth-logo">Banana ChezzBall</div>
          <div className="auth-sub">Welcome back. Log in to continue your order.</div>
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error ? <p className="form-error">{error}</p> : null}

            <button type="submit" className="btn-primary w100" disabled={submitting}>
              {submitting ? 'Logging In...' : 'Login'}
            </button>
          </form>

          <div className="admin-hint">
            <strong>Admin account</strong>
            <span>
              {adminCredentials.email} / {adminCredentials.password}
            </span>
          </div>

          <div className="auth-footer">
            Do not have an account? <Link to="/register">Sign Up</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
