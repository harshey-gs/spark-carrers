import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import SparkMark from '../components/SparkMark';

export default function DashboardEmployer() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get('/jobs/mine/list')
      .then(({ data }) => setJobs(data.jobs))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job listing? This cannot be undone.')) return;
    await api.delete(`/jobs/${id}`);
    load();
  };

  const totalApplicants = jobs.reduce((sum, j) => sum + j.applicantCount, 0);
  const openCount = jobs.filter((j) => j.status === 'open').length;

  return (
    <div className="container" style={{ padding: '48px 24px 96px' }}>
      <div className="row" style={{ gap: 10, marginBottom: 8 }}>
        <SparkMark size={18} />
        <span className="eyebrow">EMPLOYER DASHBOARD</span>
      </div>
      <h1 style={{ fontSize: '2rem' }}>Hey {user.name.split(' ')[0]}, here's {user.companyName}'s hiring</h1>
      <p style={{ marginBottom: 32 }}>Manage your listings and see who's applying.</p>

      <div className="grid-jobs" style={{ marginBottom: 40 }}>
        <div className="card"><div className="eyebrow">OPEN ROLES</div><h2 style={{ fontSize: '2rem' }}>{openCount}</h2></div>
        <div className="card"><div className="eyebrow">TOTAL LISTINGS</div><h2 style={{ fontSize: '2rem', color: 'var(--spark-cyan)' }}>{jobs.length}</h2></div>
        <div className="card"><div className="eyebrow">TOTAL APPLICANTS</div><h2 style={{ fontSize: '2rem', color: 'var(--spark-coral)' }}>{totalApplicants}</h2></div>
      </div>

      <div className="row-between" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: '1.4rem', margin: 0 }}>Your job listings</h2>
        <Link to="/jobs/new" className="btn btn-primary btn-sm">+ Post a job</Link>
      </div>

      {loading ? (
        <div className="loading-row"><SparkMark size={18} pulse /> Loading&hellip;</div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <SparkMark size={26} />
          <h3 style={{ marginTop: 12 }}>No listings yet</h3>
          <p>Post your first job to start receiving applications.</p>
          <Link to="/jobs/new" className="btn btn-primary" style={{ marginTop: 8 }}>Post a job</Link>
        </div>
      ) : (
        <div className="stack">
          {jobs.map((job) => (
            <div className="card" key={job._id}>
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <Link to={`/jobs/${job._id}`} style={{ fontWeight: 700, fontSize: '1.05rem' }}>{job.title}</Link>
                  <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.88rem' }}>
                    {job.location} &middot; {job.jobType} &middot; {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
                  </p>
                </div>
                <span className={`badge ${job.status === 'open' ? 'badge-success' : 'badge-neutral'}`}>{job.status}</span>
              </div>
              <div className="row" style={{ marginTop: 14, gap: 8 }}>
                <Link to={`/jobs/${job._id}/applicants`} className="btn btn-secondary btn-sm">View applicants</Link>
                <Link to={`/jobs/${job._id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(job._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
