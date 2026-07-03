import React from 'react';

const STATUS_STYLES = {
  applied: 'badge-cyan',
  reviewed: 'badge-violet',
  shortlisted: 'badge-amber',
  hired: 'badge-success',
  rejected: 'badge-danger',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_STYLES[status] || 'badge-neutral'}`}>{status}</span>;
}
