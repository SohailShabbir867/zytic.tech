import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  Calculator,
  CheckCircle2,
  Megaphone,
  Palette,
  Send,
} from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import MotionReveal, { EDITORIAL_EASE } from '../ui/MotionReveal';
import { AGENCY_PLAYBOOKS, SERVICE_DETAILS } from '../../data/pagesContent';
import agencyIllustration from '../../assets/services/agency-solutions.webp';

const PLAYBOOK_ICONS = {
  'paid-media': Megaphone,
  outbound: Send,
  creative: Palette,
  'full-service': Blocks,
};
const PLAYBOOK_DESCRIPTIONS = {
  'paid-media': 'Campaigns & reporting',
  outbound: 'Pipeline & outreach',
  creative: 'Brands & approvals',
  'full-service': 'Connected operations',
};

export default function AgencyPlaybookSection() {
  const [searchParams] = useSearchParams();
  const [activeId, setActiveId] = useState(() =>
    AGENCY_PLAYBOOKS.some((item) => item.id === searchParams.get('agency'))
      ? searchParams.get('agency')
      : AGENCY_PLAYBOOKS[0].id
  );
  const [clientCount, setClientCount] = useState(16);
  const shouldReduceMotion = useReducedMotion();
  const current = AGENCY_PLAYBOOKS.find((item) => item.id === activeId) || AGENCY_PLAYBOOKS[0];
  const relatedServices = SERVICE_DETAILS.filter((service) => current.serviceIds.includes(service.id));

  const weeklyHoursSaved = Math.round(clientCount * 1.45);
  const annualHoursSaved = weeklyHoursSaved * 50;
  const estimatedAnnualSavings = (annualHoursSaved * 65).toLocaleString();

  useEffect(() => {
    const requestedAgency = searchParams.get('agency');
    if (AGENCY_PLAYBOOKS.some((item) => item.id === requestedAgency)) {
      setActiveId(requestedAgency);
    }
  }, [searchParams]);

  return (
    <section
      id="agency-fit"
      className="scroll-mt-[84px] border-y border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-24"
    >
      <Container size="wide">
        <div className="mx-auto max-w-[1240px]">
          <div className="agency-intro">
            <div>
              <p className="agency-eyebrow"><span className="signal-dot" />Solutions for your agency</p>
              <h2>Built around the way <span>you work.</span></h2>
            </div>
            <p>Choose your agency type to see how the right services can work together for your team.</p>
          </div>

          <div className="agency-workspace">
          <div className="agency-sidebar">
          <div className="agency-picker-heading"><span>01</span> Select your agency type</div>
          <div role="group" aria-label="Choose your agency model" className="agency-picker">
            {AGENCY_PLAYBOOKS.map((playbook, index) => {
              const Icon = PLAYBOOK_ICONS[playbook.id] || Blocks;
              const isSelected = playbook.id === activeId;
              return (
                <button key={playbook.id} type="button" aria-pressed={isSelected}
                  aria-controls="agency-details" onClick={() => setActiveId(playbook.id)}>
                  <span className="agency-picker-icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="agency-picker-text">
                    <span className="agency-picker-label">{playbook.label}</span>
                    <span className="agency-picker-description">{PLAYBOOK_DESCRIPTIONS[playbook.id]}</span>
                  </span>
                  <span className="agency-picker-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <ArrowUpRight className="agency-picker-arrow" size={17} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <p className="agency-picker-hint">Select an agency type to explore its recommended approach.</p>
          </div>

          <div id="agency-details" className="agency-panel" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={shouldReduceMotion ? {} : { opacity: 0, y: -8, filter: 'blur(3px)' }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}>
                <div className="agency-panel-heading">
                  <div>
                    <p className="agency-panel-label"><span>02</span> Your recommended approach</p>
                    <h3>{current.headline}</h3>
                    <p className="agency-summary">{current.summary}</p>
                  </div>
                  <div className="agency-visual" aria-hidden="true">
                    <span className="agency-visual-label">YOUR WORK, CONNECTED</span>
                    <img src={agencyIllustration} alt="" loading="lazy" decoding="async" />
                    <span className="agency-visual-caption"><span />Designed for your team</span>
                  </div>
                </div>

                <div className="agency-columns">
                  <div className="agency-list-block">
                    <div className="agency-block-heading">
                      <span className="agency-block-icon muted"><AlertCircle size={19} aria-hidden="true" /></span>
                      <div><span>THE CHALLENGE</span><h4>Where work gets stuck</h4></div>
                    </div>
                    <ul>{current.painPoints.map(point => (
                      <li key={point}><span className="agency-bullet" aria-hidden="true" />{point}</li>
                    ))}</ul>
                  </div>
                  <div className="agency-list-block agency-list-solution">
                    <div className="agency-block-heading">
                      <span className="agency-block-icon"><CheckCircle2 size={19} aria-hidden="true" /></span>
                      <div><span>THE APPROACH</span><h4>What we can build</h4></div>
                    </div>
                    <ul>{current.stackBuilt.map(service => (
                      <li key={service}><CheckCircle2 size={17} aria-hidden="true" />{service}</li>
                    ))}</ul>
                  </div>
                </div>

                <div className="agency-outcomes">
                  <div className="agency-outcomes-intro">
                    <span>EXAMPLE OUTCOMES</span>
                    <p>Illustrative examples. Results depend on your project.</p>
                  </div>
                  <div className="agency-metrics">{current.metrics.map(metric => (
                    <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
                  ))}</div>
                </div>

                <div className="agency-panel-footer">
                  <div className="agency-related">
                    <span>Explore services</span>
                    <div>{relatedServices.map(service => (
                      <a key={service.id} href={`#${service.id}`}>{service.title}<ArrowDownRight size={14} aria-hidden="true" /></a>
                    ))}</div>
                  </div>
                  <Button to="/contact" variant="brand" size="lg">Plan your project</Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>

          <a
            href="#service-offerings"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[var(--text-ink)] transition-colors hover:text-[var(--color-brand-deep)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619] focus-visible:ring-offset-2"
          >
            Browse the individual services <ArrowDownRight className="h-4 w-4 text-[var(--color-brand-deep)]" aria-hidden="true" />
          </a>

          <MotionReveal className="mt-12 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:mt-16 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-5">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-deep)] sm:text-[11px]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Capacity estimate</span>
                </div>
                <h3 className="mt-3 font-display text-[24px] font-extrabold leading-tight tracking-editorial text-[var(--text-ink)] sm:text-[30px]">
                  See the time your team could get back.
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-muted)] sm:text-[14px]">
                  Adjust the number of active retainers to model a possible weekly capacity gain.
                </p>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-semibold text-[var(--text-ink)] sm:text-[13.5px]">
                    <label htmlFor="agency-retainer-count">Active retainer clients</label>
                    <output htmlFor="agency-retainer-count" className="font-mono text-[16px] text-[var(--color-brand-deep)] tabular-nums sm:text-[18px]">
                      {clientCount} clients
                    </output>
                  </div>
                  <input
                    id="agency-retainer-count"
                    type="range"
                    min="4"
                    max="60"
                    value={clientCount}
                    onChange={(event) => setClientCount(Number(event.target.value))}
                    className="mt-3 w-full cursor-pointer accent-[#DF4619]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--text-subtle)] sm:text-[11px]">
                    <span>4 clients</span>
                    <span>30 clients</span>
                    <span>60 clients</span>
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-subtle)] sm:text-[11px]">
                    Weekly time reclaimed
                  </p>
                  <p className="mt-3 font-display text-[32px] font-extrabold leading-none tracking-editorial text-[var(--text-ink)] tabular-nums sm:text-[40px]">
                    {weeklyHoursSaved} hrs
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-muted)]">
                    Across reporting, follow-ups, and onboarding
                  </p>
                </div>

                <div className="min-w-0 rounded-xl bg-[#141414] p-5 text-white sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F49674] sm:text-[11px]">
                    Annual capacity value
                  </p>
                  <p className="mt-3 break-words font-display text-[32px] font-extrabold leading-none tracking-editorial tabular-nums sm:text-[40px]">
                    ${estimatedAnnualSavings}
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/70">
                    {annualHoursSaved.toLocaleString()} estimated hours across the year
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-[11.5px] leading-relaxed text-[var(--text-subtle)]">
              Planning estimate based on 1.45 hours per client each week and a $65 blended hourly cost. Actual results depend on your workflows and project scope.
            </p>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
