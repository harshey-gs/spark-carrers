import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import SparkMark from './components/SparkMark';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobListings from './pages/JobListings';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import EditJob from './pages/EditJob';
import Profile from './pages/Profile';
import DashboardSeeker from './pages/DashboardSeeker';
import DashboardEmployer from './pages/DashboardEmployer';
import JobApplicants from './pages/JobApplicants';
import CandidateProfile from './pages/CandidateProfile';
import NotFound from './pages/NotFound';

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', padding: '32px 24px', marginTop: 64 }}>
      <div className="container row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div className="row" style={{ gap: 8 }}>
          <SparkMark size={16} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>Sparks Career</span>
        </div>
        <span className="muted" style={{ fontSize: '0.85rem' }}>&copy; {new Date().getFullYear()} Sparks Career. Built to ignite your next role.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={<JobListings />} />
          <Route path="/jobs/:id" element={<JobDetails />} />

          <Route path="/jobs/new" element={<ProtectedRoute role="employer"><PostJob /></ProtectedRoute>} />
          <Route path="/jobs/:id/edit" element={<ProtectedRoute role="employer"><EditJob /></ProtectedRoute>} />
          <Route path="/jobs/:id/applicants" element={<ProtectedRoute role="employer"><JobApplicants /></ProtectedRoute>} />
          <Route path="/candidates/:id" element={<ProtectedRoute role="employer"><CandidateProfile /></ProtectedRoute>} />
          <Route path="/employer/dashboard" element={<ProtectedRoute role="employer"><DashboardEmployer /></ProtectedRoute>} />

          <Route path="/seeker/dashboard" element={<ProtectedRoute role="seeker"><DashboardSeeker /></ProtectedRoute>} />

          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
