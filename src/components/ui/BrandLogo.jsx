import React from 'react';
import { Link } from 'react-router-dom';

export function Mark() {
  return (
    <svg width="36" height="30" viewBox="0 0 36 30" fill="#ff581c" aria-hidden="true">
      {[0, 10.7, 21.4].map((offset) => (
        <path key={offset} transform={`translate(${offset})`} d="M7 2h7L7.5 28H.4z" />
      ))}
    </svg>
  );
}

export default function BrandLogo() {
  return (
    <Link to="/" aria-label="Zytic home" className="brand-logo">
      <Mark />Zytic
    </Link>
  );
}
