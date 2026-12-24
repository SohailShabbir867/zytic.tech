import React from 'react';

export default function Container({ children, className = '', size = 'default' }) {
  const width = size === 'narrow' ? 'max-w-[980px]' : '';
  return <div className={`studio-width ${width} ${className}`}>{children}</div>;
}
