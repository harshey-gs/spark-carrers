import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import SparkMark from '../components/SparkMark';

export default function DashboardSeeker() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/mine')
      .then(({ data }) => setApplications(data.applications))
      .finally(() => setLoading(false));
  }, []);

  const counts = applications.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="container" style={{ padding: '48px 24px 96px' }}>
      <div className="row" style={{ gap: 10, marginBottom: 8 }}>
        <SparkMark size={18} />
        <span className="eyebrow">SEEKER DASHBOARD</span>
      </div>
      <h1 style={{ fontSize: '2rem' }}>Welcome back, {user.name.split(' ')[0]}</h1>
      <p style={{ marginBottom: 32 }}>Here's where every application you've sent stands right now.</p>

      <div className="grid-jobs" style={{ marginBottom: 40 }}>
        <div className="card"><div className="eyebrow">TOTAL APPLIED</div><h2 style={{ fontSize: '2rem' }}>{applications.length}</h2></div>
        <div className="card"><div className="eyebrow">SHORTLISTED</div><h2 style={{ fontSize: '2rem', color: 'var(--spark-amber)' }}>{counts.shortlisted || 0}</h2></div>
        <div className="card"><div className="eyebrow">HIRED</div><h2 style={{ fontSize: '2rem', color: 'var(--success)' }}>{counts.hired || 0}</h2></div>
      </div>

      <div className="row-between" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: '1.4rem', margin: 0 }}>Your applications</h2>
        <Link to="/jobs" className="btn btn-secondary btn-sm">Find more roles</Link>
      </div>

      {loading ? (
        <div className="loading-row"><SparkMark size={18} pulse /> Loading&hellip;</div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <SparkMark size={26} />
          <h3 style={{ marginTop: 12 }}>No applications yet</h3>
          <p>Once you apply to roles, you'll be able to track their status here.</p>
          <Link to="/jobs" className="btn btn-primary" style={{ marginTop: 8 }}>Browse open roles</Link>
        </div>
      ) : (
        <div className="stack">
          {applications.map((a) => (
            <div className="card" key={a._id}>
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <Link to={`/jobs/${a.job?._id}`} style={{ fontWeight: 700, fontSize: '1.05rem' }}>{a.job?.title || 'Job removed'}</Link>
                  <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.88rem' }}>
                    {a.job?.companyName} &middot; {a.job?.location}
                  </p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
