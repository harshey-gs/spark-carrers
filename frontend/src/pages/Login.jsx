import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SparkMark from '../components/SparkMark';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      const redirectTo = location.state?.from || (user.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
      navigate(redirectTo);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 440, padding: '72px 24px' }}>
      <div className="row" style={{ justifyContent: 'center', marginBottom: 24 }}>
        <SparkMark size={30} pulse />
      </div>
      <h1 style={{ textAlign: 'center', fontSize: '1.8rem' }}>Welcome back</h1>
      <p style={{ textAlign: 'center', marginBottom: 32 }}>Log in to keep the momentum going.</p>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
            />
          </div>
          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in\u2026' : 'Log in'}
          </button>
        </form>
      </div>

      <p style={{ textAlign: 'center', marginTop: 20 }}>
        New to Sparks Career? <Link to="/register" style={{ color: 'var(--spark-amber)', fontWeight: 600 }}>Create an account</Link>
      </p>
      <p className="muted" style={{ textAlign: 'center', fontSize: '0.82rem' }}>
        Demo logins &mdash; seeker@demo.com / password123 &middot; employer@demo.com / password123
      </p>
    </div>
  );
}
