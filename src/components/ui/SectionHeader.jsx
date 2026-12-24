import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center mx-auto max-w-[680px]' : 'max-w-[640px]'} ${className}`}>
      {eyebrow && (
        <p className="text-[13px] font-semibold text-brand tracking-[-0.01em] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-editorial text-ink leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[16px] leading-[1.6] text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
