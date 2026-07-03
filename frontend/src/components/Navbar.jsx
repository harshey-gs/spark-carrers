import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SparkMark from './SparkMark';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="row" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>
          <SparkMark size={24} />
          Sparks Career
        </Link>

        <nav className="nav-links" style={{ display: open ? 'flex' : undefined }}>
          <NavLink to="/jobs" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Find Jobs
          </NavLink>

          {user && (
            <NavLink to={dashboardPath} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Dashboard
            </NavLink>
          )}

          {user?.role === 'employer' && (
            <NavLink to="/jobs/new" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Post a Job
            </NavLink>
          )}

          {user && (
            <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Profile
            </NavLink>
          )}

          {!user ? (
            <>
              <Link to="/login" className="nav-link">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm" style={{ marginLeft: 8 }}>
                Get started
              </Link>
            </>
          ) : (
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Log out</button>
          )}
        </nav>

        <button
          className="btn btn-ghost btn-sm"
          style={{ display: 'none' }}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
