import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import SparkMark from '../components/SparkMark';

export default function CandidateProfile() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/profile/${id}`)
      .then(({ data }) => setCandidate(data.user))
      .catch((err) => setError(err.response?.data?.message || 'Could not load this profile.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-row"><SparkMark size={18} pulse /> Loading profile&hellip;</div>;
  if (error) return <div className="container" style={{ padding: '64px 24px' }}><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: 680 }}>
      <Link to="/employer/dashboard" className="btn btn-ghost btn-sm" style={{ marginBottom: 16, paddingLeft: 0 }}>&larr; Back</Link>
      <div className="card">
        <div className="row" style={{ gap: 10 }}>
          <SparkMark size={20} />
          <h1 style={{ fontSize: '1.7rem', margin: 0 }}>{candidate.name}</h1>
        </div>
        <p style={{ color: 'var(--spark-amber)', fontWeight: 600 }}>{candidate.headline}</p>
        <p className="muted">{candidate.email} {candidate.location ? `\u00b7 ${candidate.location}` : ''} {candidate.phone ? `\u00b7 ${candidate.phone}` : ''}</p>

        {candidate.skills?.length > 0 && (
          <div className="row" style={{ flexWrap: 'wrap', gap: 8, margin: '16px 0' }}>
            {candidate.skills.map((s) => <span className="badge badge-cyan" key={s}>{s}</span>)}
          </div>
        )}

        {candidate.bio && (
          <>
            <h3>About</h3>
            <p>{candidate.bio}</p>
          </>
        )}

        <p className="muted">{candidate.experienceYears} year{candidate.experienceYears === 1 ? '' : 's'} of experience</p>

        {candidate.resumeUrl && (
          <a href={candidate.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: 12 }}>
            View resume
          </a>
        )}
      </div>
    </div>
  );
}
