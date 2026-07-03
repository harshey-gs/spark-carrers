import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import SparkMark from '../components/SparkMark';

function formatSalary(min, max) {
  if (!min && !max) return 'Not disclosed';
  const fmt = (n) => `\u20b9${n.toLocaleString('en-IN')}`;
  if (min && max) return `${fmt(min)} \u2013 ${fmt(max)} / year`;
  return `${fmt(min || max)} / year`;
}

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyStatus, setApplyStatus] = useState('');
  const [applying, setApplying] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchJob = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/jobs/${id}`);
      setJob(data.job);
    } catch (err) {
      setError('This job listing could not be found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isOwner = user && job && user.role === 'employer' && job.employer?._id === user._id;

  const handleApply = async (e) => {
    e.preventDefault();
    setApplying(true);
    setApplyStatus('');
    try {
      await api.post('/applications', { jobId: id, coverLetter });
      setApplyStatus('success');
      setApplyOpen(false);
    } catch (err) {
      setApplyStatus(err.response?.data?.message || 'Could not submit application.');
    } finally {
      setApplying(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this job listing? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.delete(`/jobs/${id}`);
      navigate('/employer/dashboard');
    } catch (err) {
      setError('Could not delete this listing.');
      setDeleting(false);
    }
  };

  if (loading) return <div className="loading-row"><SparkMark size={18} pulse /> Loading role&hellip;</div>;
  if (error || !job) return <div className="container" style={{ padding: '64px 24px' }}><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: 860 }}>
      <Link to="/jobs" className="btn btn-ghost btn-sm" style={{ marginBottom: 20, paddingLeft: 0 }}>&larr; Back to all roles</Link>

      <div className="card">
        <div className="row-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge badge-amber">{job.jobType}</span>
            <h1 style={{ fontSize: '2rem', marginTop: 12 }}>{job.title}</h1>
            <div className="row" style={{ gap: 8 }}>
              <SparkMark size={16} />
              <span style={{ fontWeight: 600 }}>{job.companyName}</span>
              <span className="muted">&middot; {job.location}</span>
            </div>
          </div>

          {user?.role === 'seeker' && job.status === 'open' && (
            <button className="btn btn-primary" onClick={() => setApplyOpen((o) => !o)}>
              {applyOpen ? 'Cancel' : 'Apply now'}
            </button>
          )}
          {!user && job.status === 'open' && (
            <button className="btn btn-primary" onClick={() => navigate('/login', { state: { from: `/jobs/${id}` } })}>
              Log in to apply
            </button>
          )}
          {job.status === 'closed' && <span className="badge badge-neutral">Closed</span>}
        </div>

        {isOwner && (
          <div className="row" style={{ marginTop: 20, gap: 10 }}>
            <Link to={`/jobs/${id}/edit`} className="btn btn-secondary btn-sm">Edit listing</Link>
            <Link to={`/jobs/${id}/applicants`} className="btn btn-secondary btn-sm">View applicants ({job.applicantCount})</Link>
            <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting\u2026' : 'Delete'}
            </button>
          </div>
        )}

        {applyStatus === 'success' && <div className="alert alert-success" style={{ marginTop: 20 }}>Application sent! Track it from your dashboard.</div>}
        {applyStatus && applyStatus !== 'success' && <div className="alert alert-error" style={{ marginTop: 20 }}>{applyStatus}</div>}

        {applyOpen && (
          <form onSubmit={handleApply} className="card" style={{ marginTop: 20, background: 'var(--ink-950)' }}>
            <div className="field">
              <label htmlFor="coverLetter">Cover letter (optional)</label>
              <textarea
                id="coverLetter"
                className="textarea"
                placeholder="Tell the employer why you're a great fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" disabled={applying}>
              {applying ? 'Submitting\u2026' : 'Submit application'}
            </button>
          </form>
        )}

        <hr className="divider" />

        <div className="stack">
          <div>
            <h3>Salary</h3>
            <p style={{ color: 'var(--spark-amber)', fontWeight: 600 }}>{formatSalary(job.salaryMin, job.salaryMax)}</p>
          </div>
          <div>
            <h3>About the role</h3>
            <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
          </div>
          {job.responsibilities && (
            <div>
              <h3>Responsibilities</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{job.responsibilities}</p>
            </div>
          )}
          {job.qualifications && (
            <div>
              <h3>Qualifications</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{job.qualifications}</p>
            </div>
          )}
          {job.keywords?.length > 0 && (
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              {job.keywords.map((k) => (
                <span className="badge badge-neutral" key={k}>{k}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
