import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SparkMark from '../components/SparkMark';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('seeker');
  const [form, setForm] = useState({ name: '', email: '', password: '', companyName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register({ ...form, role });
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 460, padding: '72px 24px' }}>
      <div className="row" style={{ justifyContent: 'center', marginBottom: 24 }}>
        <SparkMark size={30} pulse />
      </div>
      <h1 style={{ textAlign: 'center', fontSize: '1.8rem' }}>Create your account</h1>
      <p style={{ textAlign: 'center', marginBottom: 24 }}>Choose how you want to use Sparks Career.</p>

      <div className="row" style={{ justifyContent: 'center', gap: 10, marginBottom: 24 }}>
        <button
          type="button"
          className={role === 'seeker' ? 'btn btn-primary' : 'btn btn-secondary'}
          onClick={() => setRole('seeker')}
        >
          I'm job hunting
        </button>
        <button
          type="button"
          className={role === 'employer' ? 'btn btn-primary' : 'btn btn-secondary'}
          onClick={() => setRole('employer')}
        >
          I'm hiring
        </button>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              className="input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jordan Lee"
            />
          </div>

          {role === 'employer' && (
            <div className="field">
              <label htmlFor="companyName">Company name</label>
              <input
                id="companyName"
                className="input"
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Nimbus Tech"
              />
            </div>
          )}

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
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
            />
          </div>
          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating account\u2026' : 'Create account'}
          </button>
        </form>
      </div>

      <p style={{ textAlign: 'center', marginTop: 20 }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--spark-amber)', fontWeight: 600 }}>Log in</Link>
      </p>
    </div>
  );
}
