import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SERVICE_PILLARS } from '../../data/servicesShowcase';
import { EDITORIAL_EASE } from '../ui/MotionReveal';

export default function ServiceArt({ id }) {
  const reduced = useReducedMotion();
  const service = SERVICE_PILLARS.find(item => item.id === id);
  return (
    <div className={`service-art art-${id}`}>
      <motion.img key={id} src={service.image} alt={service.alt} width="1536" height="1024"
        loading="lazy" decoding="async"
        initial={reduced ? false : { opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        viewport={{ once: true, margin: '100px' }} />
    </div>
  );
}
