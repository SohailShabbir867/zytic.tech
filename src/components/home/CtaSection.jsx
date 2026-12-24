import React from 'react';
import Button from '../ui/Button';
import MotionReveal from '../ui/MotionReveal';

export default function CtaSection() {
  return (
    <section id="contact" className="studio-width pb-16 sm:pb-24">
      <MotionReveal className="project-cta">
        <div className="relative z-10">
          <h2>What would you like<br /> to build<span>?</span></h2>
          <p>Tell us about your agency on a 30-minute discovery call.</p>
          <Button to="/contact" variant="brand" size="lg">Start a project</Button>
        </div>
        <div className="cta-mark" aria-hidden="true">
          <div className="sculpture"><i /><i /><i /></div>
        </div>
      </MotionReveal>
    </section>
  );
}
