import React from 'react';
import HeroSection from '../components/home/HeroSection';
import CrmDashboardShowcase from '../components/home/CrmDashboardShowcase';
import ServiceReel from '../components/home/ServiceReel';
import ServicesSection from '../components/home/ServicesSection';
import ProcessSection from '../components/home/ProcessSection';
import TechStrip from '../components/home/TechStrip';
import CtaSection from '../components/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CrmDashboardShowcase />
      <ServiceReel />
      <ServicesSection />
      <TechStrip />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
