import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';
import SparkMark from '../components/SparkMark';

const STATUS_OPTIONS = ['applied', 'reviewed', 'shortlisted', 'rejected', 'hired'];

export default function JobApplicants() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [jobRes, appsRes] = await Promise.all([
        api.get(`/jobs/${id}`),
        api.get(`/applications/job/${id}`),
      ]);
      setJob(jobRes.data.job);
      setApplications(appsRes.data.applications);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load applicants.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (appId, status) => {
    const { data } = await api.put(`/applications/${appId}/status`, { status });
    setApplications((prev) => prev.map((a) => (a._id === appId ? data.application : a)));
  };

  if (loading) return <div className="loading-row"><SparkMark size={18} pulse /> Loading applicants&hellip;</div>;
  if (error) return <div className="container" style={{ padding: '64px 24px' }}><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container" style={{ padding: '48px 24px 96px' }}>
      <Link to="/employer/dashboard" className="btn btn-ghost btn-sm" style={{ marginBottom: 16, paddingLeft: 0 }}>&larr; Back to dashboard</Link>
      <div className="eyebrow" style={{ marginBottom: 8 }}>APPLICANTS</div>
      <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>{job.title}</h1>
      <p style={{ marginBottom: 32 }}>{applications.length} candidate{applications.length === 1 ? '' : 's'} have applied so far.</p>

      {applications.length === 0 ? (
        <div className="empty-state">
          <SparkMark size={26} />
          <h3 style={{ marginTop: 12 }}>No applicants yet</h3>
          <p>Share this listing to start getting candidates.</p>
        </div>
      ) : (
        <div className="stack">
          {applications.map((app) => (
            <div className="card" key={app._id}>
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h3 style={{ margin: 0 }}>{app.applicant?.name}</h3>
                  <p className="muted" style={{ margin: '4px 0', fontSize: '0.88rem' }}>
                    {app.applicant?.headline || 'No headline provided'}
                  </p>
                  <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                    {app.applicant?.email} {app.applicant?.location ? `\u00b7 ${app.applicant.location}` : ''}
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </div>

              {app.applicant?.skills?.length > 0 && (
                <div className="row" style={{ flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {app.applicant.skills.map((s) => <span className="badge badge-neutral" key={s}>{s}</span>)}
                </div>
              )}

              {app.coverLetter && (
                <p style={{ marginTop: 12, fontSize: '0.9rem', fontStyle: 'italic' }}>&ldquo;{app.coverLetter}&rdquo;</p>
              )}

              <div className="row-between" style={{ marginTop: 16, flexWrap: 'wrap', gap: 10 }}>
                <div className="row" style={{ gap: 8 }}>
                  {app.applicant?.resumeUrl && (
                    <a href={app.applicant.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">View resume</a>
                  )}
                  <Link to={`/candidates/${app.applicant?._id}`} className="btn btn-secondary btn-sm">Full profile</Link>
                </div>
                <select
                  className="select"
                  value={app.status}
                  onChange={(e) => updateStatus(app._id, e.target.value)}
                  style={{ width: 'auto' }}
                >
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
