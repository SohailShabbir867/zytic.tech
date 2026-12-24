import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from '../ui/Button';
import { EDITORIAL_EASE } from '../ui/MotionReveal';

export default function HeroSection() {
  const reduced = useReducedMotion();
  const enter = (delay, y = 12) => reduced ? {} : {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.68, delay, ease: EDITORIAL_EASE },
  };

  return (
    <section className="editorial-hero studio-width">
      <h1>
        <motion.span {...enter(0, 28)}>Software that works </motion.span>
        <motion.span {...enter(0.09, 28)}>the way you do.</motion.span>
      </h1>
      <motion.p {...enter(0.18)}>Custom CRMs, AI automation and software for marketing agencies.</motion.p>
      <motion.div {...enter(0.24)}>
        <Button to="/contact" size="lg">Book a discovery call</Button>
      </motion.div>
    </section>
  );
}
