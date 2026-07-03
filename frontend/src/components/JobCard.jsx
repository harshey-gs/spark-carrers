import React from 'react';
import { Link } from 'react-router-dom';
import SparkMark from './SparkMark';

const typeBadge = {
  'Full-time': 'badge-amber',
  'Part-time': 'badge-cyan',
  Contract: 'badge-violet',
  Internship: 'badge-coral',
  Remote: 'badge-success',
};

function formatSalary(min, max) {
  if (!min && !max) return null;
  const fmt = (n) => (n >= 100000 ? `${(n / 100000).toFixed(1)}L` : n.toLocaleString());
  if (min && max) return `\u20b9${fmt(min)} \u2013 \u20b9${fmt(max)}`;
  return `\u20b9${fmt(min || max)}`;
}

export default function JobCard({ job }) {
  const salary = formatSalary(job.salaryMin, job.salaryMax);
  return (
    <Link to={`/jobs/${job._id}`} className="job-card">
      <div className="row-between">
        <span className={`badge ${typeBadge[job.jobType] || 'badge-neutral'}`}>{job.jobType}</span>
        {job.applicantCount > 0 && (
          <span className="muted" style={{ fontSize: '0.78rem' }}>
            {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
          </span>
        )}
      </div>
      <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{job.title}</h3>
      <div className="row" style={{ gap: 8 }}>
        <SparkMark size={14} />
        <span style={{ fontWeight: 600, color: 'var(--text-mid)' }}>{job.companyName}</span>
      </div>
      <p style={{ margin: 0, fontSize: '0.9rem' }}>{job.location}</p>
      {salary && <p style={{ margin: 0, color: 'var(--spark-amber)', fontWeight: 600, fontSize: '0.9rem' }}>{salary} / year</p>}
    </Link>
  );
}
