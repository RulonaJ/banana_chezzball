import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);

    try {
      await register(form);
      navigate('/');
    } catch (caughtError) {
      setError(caughtError.message || 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-label sour">Register Page</div>

      <section className="auth-page auth-page-register">
        <div className="auth-card">
          <div className="auth-logo">Banana ChezzBall</div>
          <div className="auth-sub">Create your account and start ordering.</div>
          <h2>Sign Up</h2>

          <form onSubmit={handleSubmit}>
            <div className="auth-grid">
              <div className="form-group">
                <label>First Name</label>
                <input value={form.firstName} onChange={updateField('firstName')} required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input value={form.lastName} onChange={updateField('lastName')} required />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={form.email} onChange={updateField('email')} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input value={form.phone} onChange={updateField('phone')} required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={updateField('password')}
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={updateField('confirmPassword')}
                required
              />
            </div>

            {error ? <p className="form-error">{error}</p> : null}

            <button type="submit" className="btn-primary w100" disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;
