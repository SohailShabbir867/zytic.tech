import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import { NAV_ITEMS } from '../../data/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const menuButton = useRef(null);
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location]);
  useEffect(() => setIsDark(document.documentElement.dataset.theme === 'dark'), []);
  useEffect(() => {
    if (!mobileOpen) return;
    function close(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [mobileOpen]);

  function toggleTheme() {
    const theme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setIsDark(!isDark);
    try { localStorage.setItem('zytic-theme', theme); } catch { /* Session only. */ }
  }

  const links = NAV_ITEMS.map(({ to, label }) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={() => setMobileOpen(false)}>
      {({ isActive }) => (
        <>
          {label}
          {isActive && <motion.span layoutId="nav-line" className="active-line" />}
        </>
      )}
    </NavLink>
  ));
  const home = <NavLink to="/" end onClick={() => setMobileOpen(false)}>Home</NavLink>;

  return (
    <header className="studio-header">
      <div className="studio-width header-content">
        <BrandLogo />
        <nav aria-label="Main navigation" className="desktop-nav">
          {home}
          <Link to="/services">Services</Link>
          <Link to="/services#agency-fit">Solutions</Link>
          {links}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button type="button" className="theme-btn" onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Button to="/book" className="call-btn">Book a <span className="call-long">discovery </span>call</Button>
          <button className="menu-btn" type="button" ref={menuButton}
            aria-expanded={mobileOpen} aria-controls={mobileOpen ? "mobile-nav" : undefined}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav id="mobile-nav" aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            {home}
            <Link to="/services">Services</Link>
            <Link to="/services#agency-fit">Solutions</Link>
            {links}
            <button type="button" onClick={() => {
              setMobileOpen(false);
              window.dispatchEvent(new Event('zytic:open-project-guide'));
            }}>
              <MessageCircle size={17} />Find the right service
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
