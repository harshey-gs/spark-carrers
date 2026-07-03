import React, { useState } from 'react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

export default function JobForm({ initial, onSubmit, submitLabel = 'Post job' }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    location: initial?.location || '',
    jobType: initial?.jobType || 'Full-time',
    salaryMin: initial?.salaryMin || '',
    salaryMax: initial?.salaryMax || '',
    description: initial?.description || '',
    responsibilities: initial?.responsibilities || '',
    qualifications: initial?.qualifications || '',
    keywords: initial?.keywords?.join(', ') || '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        salaryMin: Number(form.salaryMin) || 0,
        salaryMax: Number(form.salaryMax) || 0,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save this listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      {error && <div className="alert alert-error">{error}</div>}

      <div className="field">
        <label htmlFor="title">Job title</label>
        <input id="title" className="input" required value={form.title} onChange={set('title')} placeholder="Frontend Engineer" />
      </div>

      <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
        <div className="field" style={{ flex: '1 1 200px' }}>
          <label htmlFor="location">Location</label>
          <input id="location" className="input" required value={form.location} onChange={set('location')} placeholder="Bengaluru or Remote" />
        </div>
        <div className="field" style={{ flex: '1 1 160px' }}>
          <label htmlFor="jobType">Job type</label>
          <select id="jobType" className="select" value={form.jobType} onChange={set('jobType')}>
            {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
        <div className="field" style={{ flex: '1 1 160px' }}>
          <label htmlFor="salaryMin">Min salary (\u20b9/yr)</label>
          <input id="salaryMin" type="number" className="input" value={form.salaryMin} onChange={set('salaryMin')} placeholder="600000" />
        </div>
        <div className="field" style={{ flex: '1 1 160px' }}>
          <label htmlFor="salaryMax">Max salary (\u20b9/yr)</label>
          <input id="salaryMax" type="number" className="input" value={form.salaryMax} onChange={set('salaryMax')} placeholder="1200000" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="description">Job description</label>
        <textarea id="description" className="textarea" required value={form.description} onChange={set('description')} placeholder="What will this person do day to day?" />
      </div>

      <div className="field">
        <label htmlFor="responsibilities">Responsibilities</label>
        <textarea id="responsibilities" className="textarea" value={form.responsibilities} onChange={set('responsibilities')} placeholder="One per line works well" />
      </div>

      <div className="field">
        <label htmlFor="qualifications">Qualifications</label>
        <textarea id="qualifications" className="textarea" value={form.qualifications} onChange={set('qualifications')} placeholder="What should candidates already have?" />
      </div>

      <div className="field">
        <label htmlFor="keywords">Keywords (comma separated)</label>
        <input id="keywords" className="input" value={form.keywords} onChange={set('keywords')} placeholder="react, node, remote-friendly" />
        <span className="field-hint">Helps candidates find this role when they search.</span>
      </div>

      <button className="btn btn-primary" disabled={loading}>
        {loading ? 'Saving\u2026' : submitLabel}
      </button>
    </form>
  );
}
