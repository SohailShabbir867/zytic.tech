import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Blocks,
  Database,
  MessageCircle,
  Palette,
  RotateCcw,
  Workflow,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Mark } from '../ui/BrandLogo';
import { SERVICE_PILLARS } from '../../data/servicesShowcase';

const GUIDE_OPTIONS = [
  { id: 'crm', label: 'Bring client work into one CRM', icon: Database },
  { id: 'saas', label: 'Build a website or SaaS product', icon: Blocks },
  { id: 'ai-agents', label: 'Automate leads and workflows', icon: Workflow },
  { id: 'graphic-design', label: 'Create a brand or ad system', icon: Palette },
  { id: 'unsure', label: 'Help me choose a starting point', icon: MessageCircle },
];

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectGuide() {
  const shouldReduceMotion = useReducedMotion();
  const dialogId = useId();
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const dialog = useRef(null);
  useEffect(() => { setIsOpen(false); }, [pathname]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const opener = document.activeElement;
    dialog.current?.focus({ preventScroll: true });
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
      else document.querySelector(".menu-btn")?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    const openGuide = () => {
      setSelectedId(null);
      setIsOpen(true);
    };

    window.addEventListener('zytic:open-project-guide', openGuide);
    return () => window.removeEventListener('zytic:open-project-guide', openGuide);
  }, []);

  const selectedService = SERVICE_PILLARS.find((service) => service.id === selectedId);
  const isUnsure = selectedId === 'unsure';
  const contactHref = selectedService ? `/contact?service=${selectedService.id}` : '/contact';
  const closeGuide = () => setIsOpen(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.section
            id={dialogId}
            ref={dialog}
            tabIndex={-1}
            role="dialog"
            aria-labelledby={titleId}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: EASE }}
            className="flex max-h-[min(530px,calc(100dvh-7rem))] outline-none w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_24px_70px_-20px_rgba(20,20,20,0.35)]"
          >
            <div className="flex items-center gap-3 bg-[#141414] px-4 py-4 text-white">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-white/10 ring-1 ring-white/15">
                <Mark />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F49674]">
                  Zytic project guide
                </p>
                <h2 id={titleId} className="mt-0.5 font-display text-[15px] font-bold leading-tight">
                  Which service fits?
                </h2>
              </div>
              <button
                type="button"
                onClick={closeGuide}
                aria-label="Close project guide"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F49674]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-5">
              <AnimatePresence mode="wait" initial={false}>
                {!selectedId ? (
                  <motion.div
                    key="choices"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: EASE }}
                  >
                    <p className="mb-3 text-[13px] leading-relaxed text-[var(--text-muted)]">
                      What would you like to improve at your agency?
                    </p>
                    <div className="space-y-2">
                      {GUIDE_OPTIONS.map((option) => {
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedId(option.id)}
                            className="group flex min-h-12 w-full items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-left transition-colors hover:border-[#DF4619]/50 hover:bg-[var(--color-brand-tint)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619]"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-card)] text-[var(--color-brand-deep)]">
                              <Icon className="h-4 w-4" strokeWidth={1.9} />
                            </span>
                            <span className="flex-1 text-[12.5px] font-semibold leading-snug text-[var(--text-ink)]">
                              {option.label}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-brand-deep)]" />
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedId}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: EASE }}
                  >
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-deep)]">
                      {isUnsure ? 'A good next step' : 'A matching service'}
                    </p>
                    <h3 className="mt-2 font-display text-[19px] font-bold leading-tight text-[var(--text-ink)]">
                      {isUnsure ? 'Start with a short discovery call.' : selectedService?.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.65] text-[var(--text-muted)]">
                      {isUnsure
                        ? 'Tell us what is slowing your team down. We can help shape the right first project together.'
                        : selectedService?.description}
                    </p>

                    {selectedService && (
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Service areas">
                        {selectedService.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--text-muted)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-2">
                      {selectedService && (
                        <Link
                          to={`/services#${selectedService.id}`}
                          onClick={closeGuide}
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-[12.5px] font-semibold text-[var(--text-ink)] transition-colors hover:border-[#DF4619]/50 hover:bg-[var(--bg-card-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619]"
                        >
                          Explore this service <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link
                        to={contactHref}
                        onClick={closeGuide}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#141414] px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2A2927] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619] focus-visible:ring-offset-2"
                      >
                        Plan a project <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-[11.5px] font-semibold text-[var(--text-subtle)] transition-colors hover:text-[var(--text-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Choose another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

    </div>
  );
}
