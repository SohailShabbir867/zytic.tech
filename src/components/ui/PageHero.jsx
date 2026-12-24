import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Braces, CalendarCheck, ChartNoAxesCombined, Lightbulb, Palette, PencilRuler, Workflow } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionReveal';
const ART = {
  services: [Braces, Workflow],
  work: [ChartNoAxesCombined, Palette],
  notes: [Lightbulb, PencilRuler],
  studio: [PencilRuler, Braces],
  contact: [CalendarCheck],
};

export default function PageHero({ eyebrow, titleTop, titleAccent, description, children, art }) {
  const reduced = useReducedMotion();
  const enter = (delay) => reduced ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EDITORIAL_EASE, delay },
  };
  return (
    <section className="page-hero">
      <div className="studio-width">
        <div>
          <motion.p className="kicker" {...enter(0)}><span className="signal-dot" />{eyebrow}</motion.p>
          <h1>
            <motion.span {...enter(0.04)}>{titleTop} </motion.span>
            <motion.span {...enter(0.1)}>{titleAccent}</motion.span>
          </h1>
          <motion.p className="page-summary" {...enter(0.15)}>{description}</motion.p>
          {children && <motion.div className="mt-7" {...enter(0.2)}>{children}</motion.div>}
        </div>
        <motion.div aria-hidden="true" className={`page-art art-${art}`} {...enter(0.12)}>
          <div className="orbit orbit-a"><i /><i /></div>
          <div className="orbit orbit-b"><i /></div>
          <div className="sculpture"><i /><i /><i /></div>
          {ART[art].map((Icon, index) => (
            <span className={`floating-tool ${index ? 'flow-tool' : 'code-tool'}`} key={index}>
              <span className="tool-tile"><Icon strokeWidth={2.3} /></span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
