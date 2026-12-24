import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

// A sticky section gets one equal stretch of native scrolling for each step.
// Clicking a control moves to the middle of that stretch, keeping both in sync.
export default function useScrollSteps(count) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', progress => {
    if (!reduced) setIndex(Math.max(0, Math.min(count - 1, Math.floor(progress * count))));
  });

  function select(next) {
    if (reduced) {
      setIndex(next);
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const start = window.scrollY + rect.top;
    const distance = rect.height - window.innerHeight;
    window.scrollTo({ top: start + distance * (next + 0.5) / count, behavior: 'smooth' });
  }
  return { ref, index, reduced, select, progress: scrollYProgress };
}
