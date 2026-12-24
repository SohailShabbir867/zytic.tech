import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import BrandLogo from '../ui/BrandLogo';
import { FOOTER_COLUMNS } from '../../data/navigation';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-section)] py-14 sm:py-16">
      <Container size="wide">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
            <div className="md:col-span-5 max-w-[340px]">
              <BrandLogo />
              <p className="mt-4 text-[14px] leading-[1.6] text-[var(--text-muted)]">
                Custom software, AI automation and brand design for marketing agencies.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 gap-8">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.heading}>
                  <h3 className="text-[13px] font-semibold text-[var(--text-ink)]">
                    {column.heading}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="text-[13.5px] text-[var(--text-muted)] hover:text-[var(--text-ink)] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[var(--text-subtle)]">
            <p>© <span suppressHydrationWarning>{year}</span> Zytic Studio. All rights reserved.</p>
            <p>Custom CRMs · AI Agents · SaaS · Graphic Design</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
