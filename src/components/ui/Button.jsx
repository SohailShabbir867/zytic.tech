import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const SIZES = {
  sm: 'px-4 py-2 text-[13px] gap-1.5',
  md: 'px-5 py-2.5 text-[13.5px] gap-2',
  lg: 'px-6 py-3.5 text-[14.5px] gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  showArrow = true,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center studio-btn rounded-full font-semibold tracking-[-0.01em] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] studio-btn--${variant} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 shrink-0 opacity-90" strokeWidth={2.2} />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
