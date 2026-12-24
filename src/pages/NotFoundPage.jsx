import React from 'react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="studio-width py-24 sm:py-32">
      <p className="kicker">404 · Page not found</p>
      <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">We couldn’t find that page.</h1>
      <p className="mt-5 max-w-xl text-[var(--text-muted)]">The address may have changed. Explore our services or return to the homepage.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Go to homepage</Button>
        <Button to="/services" variant="secondary">Explore services</Button>
      </div>
    </section>
  );
}
