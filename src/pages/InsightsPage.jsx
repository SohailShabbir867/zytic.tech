import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, X } from 'lucide-react';
import ReaderDialog from '../components/ui/ReaderDialog';
import PageHero from '../components/ui/PageHero';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import MotionReveal from '../components/ui/MotionReveal';
import CtaSection from '../components/home/CtaSection';
import { INSIGHTS_ARTICLES } from '../data/pagesContent';

const TOPICS = ['All', 'Agency CRMs', 'AI Agents', 'SaaS', 'Design'];

export default function InsightsPage() {
  const [topic, setTopic] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered =
    topic === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === topic);

  return (
    <div>
      <PageHero
        art="notes"
        eyebrow="Insights"
        titleTop="Inside the"
        titleAccent="Zytic playbook."
        description="Practical notes from our studio on building CRMs, automating workflows and designing for clients."
      >
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                topic === item
                  ? 'bg-[#141414] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24 bg-[var(--bg-section)]">
        <Container size="wide">
          <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((article, idx) => (
              <MotionReveal key={article.id} delay={idx * 0.06}>
                <article
                  className="relative h-full cursor-pointer rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-8 flex flex-col justify-between transition-all hover:border-[#DF4619]/60 shadow-editorial group"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-block max-w-[85%] rounded-full bg-[var(--color-brand-tint)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--color-brand-deep)]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-subtle)]">
                        <Clock className="w-3 h-3" />
                        {article.readTime} · {article.date}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-[22px] sm:text-[25px] font-extrabold tracking-tightish leading-snug text-[var(--text-ink)] group-hover:text-[var(--color-brand-deep)] transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--text-muted)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                      Zytic Editorial
                    </span>
                    <button type="button" aria-label={`Read ${article.title}`} onClick={() => setActiveArticle(article)} className="after:absolute after:inset-0 after:rounded-[22px] inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-ink)] group-hover:text-[#DF4619] transition-colors">
                      Read playbook
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <ReaderDialog label={activeArticle.title} dismiss={() => setActiveArticle(null)}>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="relative w-full max-w-[700px] max-h-[88dvh] overflow-y-auto rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-ink)] hover:border-[#DF4619]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap items-center gap-3 pr-10">
                <span className="rounded-full bg-[var(--color-brand-tint)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--color-brand-deep)]">
                  {activeArticle.category}
                </span>
                <span className="font-mono text-[11.5px] text-[var(--text-subtle)]">
                  {activeArticle.readTime} · {activeArticle.date}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[26px] sm:text-[32px] font-extrabold tracking-editorial text-[var(--text-ink)] leading-tight pr-8">
                {activeArticle.title}
              </h3>

              <div className="mt-6 space-y-4">
                {activeArticle.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15.5px] leading-[1.75] text-[var(--text-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] text-[var(--text-muted)]">
                  Want help implementing this in your agency?
                </span>
                <Button to="/contact" variant="brand" size="md">
                  Book a discovery call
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
