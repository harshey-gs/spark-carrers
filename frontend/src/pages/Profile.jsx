import React, { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import SparkMark from '../components/SparkMark';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const isSeeker = user.role === 'seeker';

  const [form, setForm] = useState({
    name: user.name || '',
    headline: user.headline || '',
    phone: user.phone || '',
    location: user.location || '',
    skills: user.skills?.join(', ') || '',
    bio: user.bio || '',
    resumeUrl: user.resumeUrl || '',
    experienceYears: user.experienceYears || 0,
    companyName: user.companyName || '',
    companyWebsite: user.companyWebsite || '',
    companyDescription: user.companyDescription || '',
    industry: user.industry || '',
  });
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus('');
    try {
      const payload = isSeeker
        ? {
            name: form.name,
            headline: form.headline,
            phone: form.phone,
            location: form.location,
            skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
            bio: form.bio,
            resumeUrl: form.resumeUrl,
            experienceYears: Number(form.experienceYears) || 0,
          }
        : {
            name: form.name,
            companyName: form.companyName,
            companyWebsite: form.companyWebsite,
            companyDescription: form.companyDescription,
            industry: form.industry,
            location: form.location,
            phone: form.phone,
          };
      const { data } = await api.put('/profile', payload);
      updateUser(data.user);
      setStatus('success');
    } catch (err) {
      setStatus(err.response?.data?.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: 680 }}>
      <div className="row" style={{ gap: 10, marginBottom: 8 }}>
        <SparkMark size={18} />
        <span className="eyebrow">{isSeeker ? 'JOB SEEKER PROFILE' : 'EMPLOYER PROFILE'}</span>
      </div>
      <h1 style={{ fontSize: '2rem', marginBottom: 24 }}>Your profile</h1>

      <form onSubmit={handleSubmit} className="card">
        {status === 'success' && <div className="alert alert-success">Profile updated.</div>}
        {status && status !== 'success' && <div className="alert alert-error">{status}</div>}

        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" className="input" value={form.name} onChange={set('name')} required />
        </div>

        {isSeeker ? (
          <>
            <div className="field">
              <label htmlFor="headline">Headline</label>
              <input id="headline" className="input" value={form.headline} onChange={set('headline')} placeholder="Frontend Developer | React" />
            </div>
            <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
              <div className="field" style={{ flex: '1 1 200px' }}>
                <label htmlFor="location">Location</label>
                <input id="location" className="input" value={form.location} onChange={set('location')} placeholder="City, Country" />
              </div>
              <div className="field" style={{ flex: '1 1 160px' }}>
                <label htmlFor="phone">Phone</label>
                <input id="phone" className="input" value={form.phone} onChange={set('phone')} placeholder="+91 90000 00000" />
              </div>
              <div className="field" style={{ flex: '1 1 140px' }}>
                <label htmlFor="experienceYears">Years of experience</label>
                <input id="experienceYears" type="number" className="input" value={form.experienceYears} onChange={set('experienceYears')} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="skills">Skills (comma separated)</label>
              <input id="skills" className="input" value={form.skills} onChange={set('skills')} placeholder="React, Node.js, CSS" />
            </div>
            <div className="field">
              <label htmlFor="resumeUrl">Resume link</label>
              <input id="resumeUrl" className="input" value={form.resumeUrl} onChange={set('resumeUrl')} placeholder="https://drive.google.com/..." />
              <span className="field-hint">Paste a link to your resume (Google Drive, Dropbox, personal site).</span>
            </div>
            <div className="field">
              <label htmlFor="bio">About you</label>
              <textarea id="bio" className="textarea" value={form.bio} onChange={set('bio')} placeholder="A short summary employers will see." />
            </div>
          </>
        ) : (
          <>
            <div className="field">
              <label htmlFor="companyName">Company name</label>
              <input id="companyName" className="input" value={form.companyName} onChange={set('companyName')} required />
            </div>
            <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
              <div className="field" style={{ flex: '1 1 200px' }}>
                <label htmlFor="industry">Industry</label>
                <input id="industry" className="input" value={form.industry} onChange={set('industry')} placeholder="Software, Retail, ..." />
              </div>
              <div className="field" style={{ flex: '1 1 200px' }}>
                <label htmlFor="location">Location</label>
                <input id="location" className="input" value={form.location} onChange={set('location')} placeholder="City, Country" />
              </div>
            </div>
            <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
              <div className="field" style={{ flex: '1 1 200px' }}>
                <label htmlFor="companyWebsite">Company website</label>
                <input id="companyWebsite" className="input" value={form.companyWebsite} onChange={set('companyWebsite')} placeholder="https://..." />
              </div>
              <div className="field" style={{ flex: '1 1 160px' }}>
                <label htmlFor="phone">Phone</label>
                <input id="phone" className="input" value={form.phone} onChange={set('phone')} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="companyDescription">About the company</label>
              <textarea id="companyDescription" className="textarea" value={form.companyDescription} onChange={set('companyDescription')} placeholder="What does your company do?" />
            </div>
          </>
        )}

        <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving\u2026' : 'Save changes'}</button>
      </form>
    </div>
  );
}
