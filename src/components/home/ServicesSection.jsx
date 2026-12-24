import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SERVICE_PILLARS } from '../../data/servicesShowcase';
import MotionReveal, { EDITORIAL_EASE } from '../ui/MotionReveal';
import ServiceArt from '../services/ServiceArt';
import Button from '../ui/Button';

export default function ServicesSection() {
  const [active, setActive] = useState(SERVICE_PILLARS[0]);
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.42, ease: EDITORIAL_EASE };

  return (
    <section id="services" className="studio-section studio-width">
      <MotionReveal className="section-intro">
        <div>
          <p className="kicker"><span className="signal-dot" />Our services</p>
          <h2>What we build<span>.</span></h2>
        </div>
        <Button to="/services" variant="secondary">All services</Button>
      </MotionReveal>
      <div className="service-showcase">
        <MotionReveal className="service-list">
          {SERVICE_PILLARS.map(service => {
            const selected = active.id === service.id;
            return (
              <div key={service.id} className="service-row">
                <h3>
                  <button type="button" aria-expanded={selected} aria-disabled={selected}
                    aria-controls={`detail-${service.id}`}
                    onPointerEnter={event => {
                      if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                        setActive(service);
                      }
                    }}
                    onClick={() => setActive(service)}>
                    <span>{service.number}</span>
                    {service.title}
                    {selected ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </h3>
                <div id={`detail-${service.id}`} inert={!selected ? '' : undefined}>
                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.div className="overflow-hidden" transition={transition}
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}>
                        <div className="service-detail">
                          <p>{service.description}</p>
                          <Link to={`/services#${service.id}`}>Explore service <ArrowUpRight size={16} /></Link>
                        </div>
                        <div className="mobile-art"><ServiceArt id={service.id} /></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </MotionReveal>
        <MotionReveal className="service-spotlight" delay={0.1}>
          <Link to={`/services#${active.id}`} aria-label={`Explore ${active.title}`}>
            <AnimatePresence initial={false}>
              <motion.div key={active.id} className="absolute inset-0" transition={transition}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <ServiceArt id={active.id} />
              </motion.div>
            </AnimatePresence>
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
}
