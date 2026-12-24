import React from 'react';
import { motion } from 'framer-motion';

export default function ImageServiceFrame({ src, alt, cyanShift = true }) {
  return (
    <div className="relative h-full w-full bg-[#F5FAFA] overflow-hidden select-none">
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.015 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={
          cyanShift
            ? { filter: 'hue-rotate(168deg) saturate(1.12) brightness(1.02)' }
            : undefined
        }
        className="h-full w-full object-cover object-center"
        loading="eager"
      />
    </div>
  );
}
