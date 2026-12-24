import React from 'react';
import PageHero from '../components/ui/PageHero';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import MotionReveal from '../components/ui/MotionReveal';
import CtaSection from '../components/home/CtaSection';
import ServiceArt from '../components/services/ServiceArt';
import { ABOUT_VALUES, TECH_STACK } from '../data/pagesContent';

const STUDIO_STATS = [
  { value: '4 pillars', label: 'CRM, SaaS, AI Agents & Design' },
  { value: 'Weekly', label: 'Live shippable sprint demos' },
  { value: '100%', label: 'Codebase & Figma ownership' },
  { value: '24/7', label: 'Automated workflow reliability' },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        art="studio"
        eyebrow="About Zytic"
        titleTop="A studio built"
        titleAccent="for agencies."
        description="Our designers and engineers work together on your dashboards, automations and brand, from the first sketch through launch."
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/contact" variant="primary" size="md">
            Talk to us
          </Button>
          <Button to="/work" variant="secondary" size="md">
            Explore our work
          </Button>
        </div>
      </PageHero>

      {/* Studio story */}
      <section className="py-16 sm:py-24 bg-[var(--bg-section)] border-b border-[var(--border-subtle)]">
        <Container size="wide">
          <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <MotionReveal className="lg:col-span-7">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-brand-deep)]">
                Why we started Zytic
              </p>
              <h2 className="mt-3 font-display text-[30px] sm:text-[40px] font-extrabold tracking-editorial leading-[1.08] text-[var(--text-ink)]">
                Agencies deserve software as sharp as the campaigns they run.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[var(--text-muted)]">
                Marketing agencies move fast—launching campaigns, managing dozens of retainers, qualifying hundreds of leads, and proving ROI every single week. Yet most agencies are forced to run on bloated, disconnected SaaS tools that slow their teams down.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--text-muted)]">
                We founded Zytic to bridge engineering, AI automation, and graphic design under one roof—building bespoke CRMs, white-label SaaS platforms, autonomous n8n agents, and high-converting visual systems that agencies actually own.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--border-subtle)]">
                {STUDIO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-[22px] font-extrabold text-[var(--text-ink)]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[12px] text-[var(--text-subtle)] leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <ServiceArt id="saas" />
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Operating Principles */}
      <section className="py-20 sm:py-24 bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)]">
        <Container size="wide">
          <div className="mx-auto max-w-[1240px]">
            <MotionReveal>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-brand-deep)]">
                Principles
              </p>
              <h2 className="mt-2 font-display text-[30px] sm:text-[40px] font-extrabold tracking-editorial text-[var(--text-ink)]">
                How we engineer every build.
              </h2>
            </MotionReveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              {ABOUT_VALUES.map((val, idx) => (
                <MotionReveal key={val.number} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
                    <span className="font-mono text-[12px] font-bold text-[var(--color-brand-deep)]">
                      {val.number}
                    </span>
                    <h3 className="mt-4 font-display text-[20px] font-bold text-[var(--text-ink)]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--text-muted)]">
                      {val.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>

            {/* Tech Stack Strip */}
            <MotionReveal className="mt-14 pt-10 border-t border-[var(--border-subtle)]">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-4">
                Core Technology &amp; Design Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[12px] font-medium text-[var(--text-ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <div className="pt-16">
        <CtaSection />
      </div>
    </div>
  );
}
