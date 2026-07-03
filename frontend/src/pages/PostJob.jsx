import React from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import JobForm from '../components/JobForm';

export default function PostJob() {
  const navigate = useNavigate();

  const handleCreate = async (payload) => {
    const { data } = await api.post('/jobs', payload);
    navigate(`/jobs/${data.job._id}`);
  };

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: 720 }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>NEW LISTING</div>
      <h1 style={{ fontSize: '2rem', marginBottom: 24 }}>Post a job</h1>
      <JobForm onSubmit={handleCreate} submitLabel="Post job" />
    </div>
  );
}
