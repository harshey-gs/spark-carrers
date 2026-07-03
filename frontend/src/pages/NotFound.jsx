import React from 'react';
import { Link } from 'react-router-dom';
import SparkMark from '../components/SparkMark';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
      <SparkMark size={30} pulse />
      <h1 style={{ marginTop: 16 }}>This spark fizzled out</h1>
      <p>We couldn't find the page you were looking for.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </div>
  );
}
