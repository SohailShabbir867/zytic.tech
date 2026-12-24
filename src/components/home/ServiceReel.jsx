import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useScrollSteps from './useScrollSteps';

const SERVICES = [
  {
    name: 'CRM dashboards',
    description: 'See deals, client activity and next steps in one place.',
    icon: (
      <>
        <rect x="4" y="26" width="11" height="18" rx="3" fill="#FFAD75" />
        <rect x="19" y="15" width="11" height="29" rx="3" fill="#FF773E" />
        <rect x="34" y="4" width="11" height="40" rx="3" fill="#F14313" />
      </>
    ),
  },
  {
    name: 'Graphic design',
    description: 'Give your ads, pitch decks and social posts a consistent look.',
    icon: (
      <g transform="rotate(-12 24 24)">
        <rect x="6" y="3" width="36" height="42" rx="7" fill="#6B45ED" />
        <circle cx="31" cy="14" r="5" fill="#FFE6A0" />
        <path d="M6 30 19 17l23 23q-2 5-7 5H13a7 7 0 0 1-7-7Z" fill="#FC80BE" />
        <path d="M17 45 35 27l7 7v4a7 7 0 0 1-7 7Z" fill="#F73980" />
      </g>
    ),
  },
  {
    name: 'AI agents',
    description: 'Qualify new leads and draft replies for your team to review.',
    icon: (
      <>
        <path d="M19 5C22 21 25 24 40 27 25 30 22 33 19 47 16 33 13 30 0 27 13 24 16 21 19 5Z" fill="#4264F5" />
        <path d="M37 0q1 9 11 11-10 2-11 11-2-9-11-11Q35 9 37 0Z" fill="#72BFFF" />
        <circle cx="38" cy="39" r="4" fill="#7B63FF" />
      </>
    ),
  },
  {
    name: 'Automation',
    description: 'Create tasks and send a kickoff email when a client signs.',
    icon: (
      <>
        <path d="M12 24h6q6 0 6-6v-2q0-6 6-6h7M18 24q6 0 6 6v2q0 6 6 6h7"
          fill="none" stroke="#13986F" strokeWidth="4" />
        <rect x="1" y="16" width="16" height="16" rx="5" fill="#018E6B" />
        <rect x="31" y="2" width="16" height="16" rx="5" fill="#22BD86" />
        <rect x="31" y="30" width="16" height="16" rx="5" fill="#65D8B4" />
      </>
    ),
  },
];

const focusTransition = {
  enter: direction => ({ opacity: 0, filter: 'blur(10px)', y: 18 * direction }),
  focused: {
    opacity: 1, filter: 'blur(0px)', y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  exit: direction => ({
    opacity: 0, filter: 'blur(10px)', y: -14 * direction,
    transition: { duration: 0.17, ease: 'easeIn' },
  }),
};

export default function ServiceReel() {
  const { ref, index, reduced, select } = useScrollSteps(SERVICES.length);
  const previous = useRef(index);
  const direction = index < previous.current ? -1 : 1;
  useEffect(() => { previous.current = index; }, [index]);
  const { name, icon, description } = SERVICES[index];

  return (
    <section id="services-overview" className="service-story" ref={ref} aria-labelledby="service-story-title">
      <div className="story-frame">
        <h2 id="service-story-title"><span className="signal-dot" />Our services</h2>
        <div className="reel-stage" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div className="service-reel" key={name}
              variants={reduced ? undefined : focusTransition} custom={direction}
              initial="enter" animate="focused" exit="exit">
              <h3 className="reel-label">
                <span className="reel-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48">{icon}</svg>
                </span>
                <span>{name}<span className="reel-period" aria-hidden="true">.</span></span>
              </h3>
              <p>{description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="reel-controls" role="group" aria-label="Choose a service">
          {SERVICES.map((service, i) => (
            <button type="button" key={service.name} aria-label={`Show ${service.name}`}
              aria-pressed={i === index} onClick={() => select(i)}><span /></button>
          ))}
        </div>
      </div>
    </section>
  );
}
