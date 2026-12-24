import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollProgressDock() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3,
  });
  const shouldReduceMotion = useReducedMotion();
  const [showTopBtn, setShowTopBtn] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setShowTopBtn(latest > 0.1);
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {showTopBtn && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 right-6 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-ink)] shadow-toast transition-colors hover:bg-[var(--bg-card-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4619] sm:flex"
        >
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 44 44"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#DCD6CC"
              strokeWidth="2.2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#DF4619"
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{
                pathLength: shouldReduceMotion ? scrollYProgress : smoothProgress,
              }}
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
