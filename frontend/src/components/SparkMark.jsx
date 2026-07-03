import React from 'react';

// Signature mark: a four-point spark burst, used as logo, bullet, and motif.
export default function SparkMark({ size = 22, pulse = false, className = '' }) {
  return (
    <svg
      className={`spark-mark ${pulse ? 'spark-pulse' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="spark-gradient" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffb62b" />
          <stop offset="55%" stopColor="#ff4f78" />
          <stop offset="100%" stopColor="#9b7bff" />
        </linearGradient>
      </defs>
      <path d="M12 0 C12.5 6.5 13.5 8.5 20 9 C13.5 9.5 12.5 11.5 12 18 C11.5 11.5 10.5 9.5 4 9 C10.5 8.5 11.5 6.5 12 0 Z" />
      <path d="M20.5 15 C20.75 17.5 21 18 23 18.3 C21 18.6 20.75 19 20.5 21.5 C20.25 19 20 18.6 18 18.3 C20 18 20.25 17.5 20.5 15 Z" opacity="0.85" />
    </svg>
  );
}
