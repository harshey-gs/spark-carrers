import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import SparkMark from '../components/SparkMark';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [minSalary, setMinSalary] = useState('');

  const fetchJobs = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get('/jobs', {
        params: { keyword, location, jobType, minSalary, page: p, limit: 9 },
      });
      setJobs(data.jobs);
      setTotal(data.total);
      setPages(data.pages);
      setPage(data.page);
    } catch (err) {
      // fail quietly, empty state will show
    } finally {
      setLoading(false);
    }
  }, [keyword, location, jobType, minSalary]);

  useEffect(() => {
    fetchJobs(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    fetchJobs(1);
  };

  const clearFilters = () => {
    setKeyword('');
    setLocation('');
    setJobType('');
    setMinSalary('');
    setTimeout(() => fetchJobs(1), 0);
  };

  return (
    <div className="container" style={{ padding: '48px 24px 96px' }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>OPEN ROLES</div>
      <h1 style={{ fontSize: '2.2rem', marginBottom: 24 }}>Find your next spark</h1>

      <form onSubmit={onSearch} className="card" style={{ marginBottom: 32 }}>
        <div className="row" style={{ flexWrap: 'wrap', gap: 14 }}>
          <div className="field" style={{ flex: '2 1 220px', marginBottom: 0 }}>
            <label htmlFor="keyword">Keyword</label>
            <input
              id="keyword"
              className="input"
              placeholder="Job title, skill, or company"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="field" style={{ flex: '1 1 160px', marginBottom: 0 }}>
            <label htmlFor="location">Location</label>
            <input
              id="location"
              className="input"
              placeholder="City or Remote"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="field" style={{ flex: '1 1 160px', marginBottom: 0 }}>
            <label htmlFor="jobType">Job type</label>
            <select id="jobType" className="select" value={jobType} onChange={(e) => setJobType(e.target.value)}>
              <option value="">Any type</option>
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ flex: '1 1 160px', marginBottom: 0 }}>
            <label htmlFor="minSalary">Min salary (\u20b9/yr)</label>
            <input
              id="minSalary"
              type="number"
              className="input"
              placeholder="e.g. 600000"
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
            />
          </div>
        </div>
        <div className="row" style={{ marginTop: 18, gap: 10 }}>
          <button className="btn btn-primary" type="submit">Search jobs</button>
          <button className="btn btn-ghost" type="button" onClick={clearFilters}>Clear filters</button>
        </div>
      </form>

      {loading ? (
        <div className="loading-row"><SparkMark size={18} pulse /> Sparking up results&hellip;</div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <SparkMark size={26} />
          <h3 style={{ marginTop: 12 }}>No roles match yet</h3>
          <p>Try widening your search or clearing filters.</p>
        </div>
      ) : (
        <>
          <p className="muted" style={{ marginBottom: 16 }}>{total} role{total === 1 ? '' : 's'} found</p>
          <div className="grid-jobs">
            {jobs.map((job) => (
              <JobCard job={job} key={job._id} />
            ))}
          </div>
          {pages > 1 && (
            <div className="row" style={{ justifyContent: 'center', marginTop: 32, gap: 8 }}>
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={p === page ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                  onClick={() => fetchJobs(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
