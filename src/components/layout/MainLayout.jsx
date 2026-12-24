import React, { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgressDock from './ScrollProgressDock';
import ProjectGuide from './ProjectGuide';
import { EDITORIAL_EASE } from '../ui/MotionReveal';
import PageMetadata from './PageMetadata';

const useScrollLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function MainLayout() {
  const { pathname, hash, key } = useLocation();
  const reduced = useReducedMotion();

  useScrollLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash, key, reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <PageMetadata />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <motion.div key={pathname} initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }} transition={{ duration: 0.32, ease: EDITORIAL_EASE }}>
            <Outlet />
          </motion.div>
        </main>
        <Footer />
        <ScrollProgressDock />
        <ProjectGuide />
      </div>
    </MotionConfig>
  );
}
