import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import JobForm from '../components/JobForm';
import SparkMark from '../components/SparkMark';

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(({ data }) => setJob(data.job))
      .catch(() => setError('Could not load this listing.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (payload) => {
    await api.put(`/jobs/${id}`, payload);
    navigate(`/jobs/${id}`);
  };

  if (loading) return <div className="loading-row"><SparkMark size={18} pulse /> Loading listing&hellip;</div>;
  if (error) return <div className="container" style={{ padding: '64px 24px' }}><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: 720 }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>EDIT LISTING</div>
      <h1 style={{ fontSize: '2rem', marginBottom: 24 }}>{job.title}</h1>
      <JobForm initial={job} onSubmit={handleUpdate} submitLabel="Save changes" />
    </div>
  );
}
