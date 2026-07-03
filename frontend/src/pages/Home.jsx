import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import SparkMark from '../components/SparkMark';

const FEATURES = [
  {
    title: 'User Authentication',
    desc: 'Secure sign up and login with encrypted passwords and token-based sessions.',
    color: 'var(--spark-amber)',
  },
  {
    title: 'Profile Management',
    desc: 'Job seeker profiles with skills and resume links; employer profiles with company details.',
    color: 'var(--spark-coral)',
  },
  {
    title: 'Job Listings',
    desc: 'Employers create, edit and delete listings with title, salary, and responsibilities.',
    color: 'var(--spark-cyan)',
  },
  {
    title: 'Job Search',
    desc: 'Search by keyword and filter by location, job type, and minimum salary.',
    color: 'var(--spark-violet)',
  },
  {
    title: 'Job Application',
    desc: 'Seekers apply directly with a cover letter; employers review every candidate.',
    color: 'var(--spark-amber)',
  },
  {
    title: 'Dashboards',
    desc: 'Separate dashboards to track applications or manage listings and candidates.',
    color: 'var(--spark-coral)',
  },
];

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api
      .get('/jobs', { params: { limit: 3 } })
      .then(({ data }) => setJobs(data.jobs))
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '96px 0 64px', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <div className="eyebrow row" style={{ justifyContent: 'center', marginBottom: 18 }}>
            <SparkMark size={16} pulse /> A JOB PLATFORM THAT IGNITES CAREERS
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', lineHeight: 1.08 }}>
            Find work that <span style={{ background: 'var(--ignite)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>lights you up.</span>
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: 560, margin: '0 auto 32px' }}>
            Sparks Career connects job seekers with employers who are hiring right now &mdash;
            no noise, no clutter, just the roles worth applying to.
          </p>
          <div className="row" style={{ justifyContent: 'center', gap: 14 }}>
            <Link to="/jobs" className="btn btn-primary">Browse open roles</Link>
            <Link to="/register" className="btn btn-secondary">Post a job for free</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container" style={{ padding: '48px 0' }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>WHAT'S INSIDE</div>
        <h2 style={{ fontSize: '2rem', marginBottom: 40 }}>Everything both sides of hiring need</h2>
        <div className="grid-jobs">
          {FEATURES.map((f) => (
            <div className="card" key={f.title}>
              <SparkMark size={20} className="" />
              <h3 style={{ fontSize: '1.1rem', marginTop: 14 }}>{f.title}</h3>
              <p style={{ fontSize: '0.92rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent jobs */}
      {jobs.length > 0 && (
        <section className="container" style={{ padding: '48px 0 96px' }}>
          <div className="row-between" style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Freshly posted</h2>
            <Link to="/jobs" className="btn btn-ghost btn-sm">See all roles &rarr;</Link>
          </div>
          <div className="grid-jobs">
            {jobs.map((job) => (
              <JobCard job={job} key={job._id} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
