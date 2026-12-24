import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/homeContent';
import Button from '../ui/Button';
import ReaderDialog from '../ui/ReaderDialog';
import useScrollSteps from './useScrollSteps';

const total = PROCESS_STEPS.length;
const twoDigits = number => String(number).padStart(2, '0');

function Dial({ progress, index, reduced }) {
  const angle = useTransform(progress, [0, 1], [0, 360]);
  const rotation = useSpring(angle, { stiffness: 220, damping: 30, mass: 0.85 });

  return (
    <div className="dial-face" aria-hidden="true">
      <motion.div className="dial-orbit" style={{ rotate: reduced ? (index + 0.5) * 360 / total : rotation }}>
        <span className="dial-marker" />
      </motion.div>
      <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeLinecap="round">
        {Array.from({ length: 60 }, (_, tick) => (
          <path key={tick} transform={`rotate(${tick * 6} 300 300)`}
            d={tick % 5 ? 'M300 34v11' : 'M300 32v22'}
            strokeWidth={tick % 5 ? 1.7 : 3.8} />
        ))}
      </svg>
    </div>
  );
}

function StageDetails({ step, dismiss }) {
  return (
    <ReaderDialog label={step.title} dismiss={dismiss}>
      <div className="stage-details">
        <button className="stage-close" type="button" aria-label="Close stage details" onClick={dismiss}>
          <X size={19} />
        </button>
        <p className="kicker"><span className="signal-dot" />{step.duration}</p>
        <h2>{step.title}</h2>
        <p>{step.details}</p>
        <h3>What you get</h3>
        <ul>
          {step.deliverables.map(item => <li key={item}><Check size={17} />{item}</li>)}
        </ul>
        <Button to="/contact">Book a discovery call</Button>
      </div>
    </ReaderDialog>
  );
}

export default function ProcessSection() {
  const { ref, index, select, reduced, progress } = useScrollSteps(total);
  const [details, setDetails] = useState(null);
  const [destination, setDestination] = useState(null);
  const current = PROCESS_STEPS[index];
  const navigationIndex = destination ?? index;

  // While the page is still scrolling, count repeat presses from the requested stage.
  useEffect(() => {
    if (destination === null) return;
    if (index === destination) {
      setDestination(null);
      return;
    }
    const cancel = () => setDestination(null);
    window.addEventListener('scrollend', cancel);
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchmove', cancel, { passive: true });
    return () => {
      window.removeEventListener('scrollend', cancel);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchmove', cancel);
    };
  }, [destination, index]);

  function advance(delta) {
    const next = navigationIndex + delta;
    if (next < 0 || next >= total) return;
    if (!reduced) setDestination(next);
    select(next);
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    advance(event.key === 'ArrowRight' ? 1 : -1);
  }

  return (
    <section id="process" className="process-story" aria-label="Our process" ref={ref}>
      <div className="story-frame">
        <div className="process-clock" onKeyDown={onKeyDown}>
          <Dial progress={progress} index={index} reduced={reduced} />
          <div className="clock-stages" aria-live="polite" aria-atomic="true">
            {PROCESS_STEPS.map((step, i) => {
              const [first, second] = step.title.split(' & ');
              return (
                <div className="clock-content" key={step.title} aria-hidden={i !== index}
                  style={{ '--direction': Math.sign(i - index) }}>
                  <img className="clock-art" src={step.image} alt="" loading="lazy" decoding="sync" />
                  <h2>{first} <span>&amp;</span> {second}</h2>
                  <p className="clock-description">{step.description}</p>
                </div>
              );
            })}
          </div>
          <button type="button" className="clock-more" aria-haspopup="dialog"
            aria-label={`Learn More about ${current.title}`} onClick={() => setDetails(current)}>
            Learn More <ArrowRight />
          </button>
          <div className="clock-controls" role="group" aria-label="Project stages">
            <button type="button" aria-label="Previous project stage" aria-keyshortcuts="ArrowLeft"
              aria-disabled={navigationIndex === 0} onClick={() => advance(-1)}>
              <ArrowLeft />
            </button>
            <span>{twoDigits(index + 1)} <span>/ {twoDigits(total)}</span></span>
            <button type="button" aria-label="Next project stage" aria-keyshortcuts="ArrowRight"
              aria-disabled={navigationIndex === total - 1} onClick={() => advance(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {details && <StageDetails step={details} dismiss={() => setDetails(null)} />}
      </AnimatePresence>
    </section>
  );
}
