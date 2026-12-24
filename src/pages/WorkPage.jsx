import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import ReaderDialog from '../components/ui/ReaderDialog';
import PageHero from '../components/ui/PageHero';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import MotionReveal from '../components/ui/MotionReveal';
import CtaSection from '../components/home/CtaSection';
import ServiceArt from '../components/services/ServiceArt';
import { CASE_STUDIES } from '../data/pagesContent';

const CATEGORIES = ['All', 'CRM', 'SaaS', 'AI Agents', 'Design'];

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);

  const visibleStudies =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === filter);

  return (
    <div>
      <PageHero
        art="work"
        eyebrow="Our Work"
        titleTop="Selected work"
        titleAccent="for agencies."
        description="Explore the problem, the tools and the design decisions behind each CRM, client portal, automation and brand system."
      >
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                filter === cat
                  ? 'bg-[#141414] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24 bg-[var(--bg-section)]">
        <Container size="wide">
          <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visibleStudies.map((study, idx) => (
              <MotionReveal key={study.id} delay={idx * 0.06}>
                <article className="h-full flex flex-col justify-between rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden group">
                  <ServiceArt id={study.frameType} />
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[var(--color-brand-tint)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--color-brand-deep)]">
                          {study.category}
                        </span>
                        <span className="font-mono text-[11.5px] text-[var(--text-subtle)]">
                          {study.client}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-[22px] sm:text-[25px] font-extrabold tracking-tightish text-[var(--text-ink)] leading-snug">
                        {study.title}
                      </h2>
                      <p className="mt-2 font-mono text-[12px] font-semibold text-[var(--color-brand-deep)]">
                        {study.impact}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-muted)]">
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {study.deliverables.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-ink)] hover:text-[#DF4619] transition-colors shrink-0"
                      >
                        <span>Read case study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <ReaderDialog label={selectedStudy.title} dismiss={() => setSelectedStudy(null)}>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="relative w-full min-w-0 max-w-[760px] max-h-[88dvh] overflow-x-hidden overflow-y-auto rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-ink)] hover:border-[#DF4619]"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-block max-w-[85%] rounded-full bg-[var(--color-brand-tint)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--color-brand-deep)]">
                {selectedStudy.category} · {selectedStudy.client}
              </span>
              <h3 className="mt-4 font-display text-[26px] sm:text-[32px] font-extrabold tracking-editorial text-[var(--text-ink)] leading-tight pr-8">
                {selectedStudy.title}
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {selectedStudy.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 sm:p-4"
                  >
                    <div className="font-display text-[21px] font-extrabold text-[var(--color-brand-deep)] tabular-nums sm:text-[24px]">
                      {m.value}
                    </div>
                    <div className="mt-1 break-words text-[11px] leading-snug text-[var(--text-muted)] sm:text-[11.5px]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                    The Challenge
                  </h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                    {selectedStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                    What Zytic Built
                  </h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                    {selectedStudy.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                    Key Deliverables
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedStudy.deliverables.map((d) => (
                      <div
                        key={d}
                        className="flex items-center gap-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2 text-[13px] font-medium text-[var(--text-ink)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DF4619] shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap justify-between items-center gap-3">
                <span className="text-[13px] text-[var(--text-muted)]">
                  Want a similar system built for your agency?
                </span>
                <Button to="/contact" variant="brand" size="md">
                  Start a similar build
                </Button>
              </div>
            </motion.div>
          </ReaderDialog>
        )}
      </AnimatePresence>

      <div className="pt-16">
        <CtaSection />
      </div>
    </div>
  );
}
