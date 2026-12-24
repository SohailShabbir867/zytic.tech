import React from 'react';
import { Box, Layers, PenTool, Users } from 'lucide-react';
import Button from '../components/ui/Button';
import MotionReveal from '../components/ui/MotionReveal';
import { TECH_STACK } from '../data/pagesContent';
import studioArt from '../assets/about-studio.webp';
import '../styles/about.css';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Make it useful',
    description: 'Build tools that solve real problems and help teams get more done with less friction.',
    icon: Layers,
  },
  {
    number: '02',
    title: 'Work together',
    description: 'Keep your team involved through the decisions, feedback and details that shape the work.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Build to last',
    description: 'Create thoughtful software that can grow with your agency and adapt to what comes next.',
    icon: Box,
  },
  {
    number: '04',
    title: 'Make it yours',
    description: 'Shape your software and visual identity around the way your team and clients work.',
    icon: PenTool,
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero about-wrap">
        <div className="about-hero-copy">
          <p className="about-overline">About Zytic</p>
          <h1>Good ideas deserve better <span>software.</span></h1>
          <p>We bring strategy, design and engineering together to help agencies do their best work.</p>
          <div className="about-hero-actions">
            <Button to="/contact">Talk to us</Button>
            <Button to="/work" variant="secondary">Explore our work</Button>
          </div>
        </div>
        <div className="about-art">
          <img src={studioArt} alt="Illustration of connected dashboard, code and design interfaces" width="1280" height="853" />
        </div>
      </section>

      <section className="about-story about-wrap" aria-labelledby="about-story-title">
        <div className="about-story-art" aria-hidden="true" />
        <div className="about-story-content">
          <h2 id="about-story-title">Built for the work behind the work.</h2>
          <div className="about-story-text">
            <p>Agencies move fast, juggle complex work and need tools that support the way they work. That’s where we come in.</p>
            <p>We design and build CRM dashboards, SaaS products, AI automation and brand systems that bring clarity and create room for bigger ideas.</p>
          </div>
        </div>
      </section>

      <section className="about-principles about-wrap" aria-labelledby="about-principles-title">
        <h2 id="about-principles-title" className="about-principles-heading">How we work</h2>
        <div className="about-principles-grid">
          {PRINCIPLES.map(({ number, title, description, icon: Icon }, index) => (
            <MotionReveal key={number} className="about-principle" delay={index * 0.06}>
              <span className="about-number">{number}</span>
              <Icon size={38} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="about-tech about-wrap" aria-labelledby="about-tech-title">
        <p id="about-tech-title">Our technology &amp; design stack</p>
        <ul>{TECH_STACK.map(tech => <li key={tech}>{tech}</li>)}</ul>
      </section>

      <section className="about-cta">
        <div className="about-wrap">
          <h2>Let’s build something useful.</h2>
          <p>Tell us what you’re working on and where you’d like to go next.</p>
          <Button to="/contact" variant="brand" size="lg">Book a discovery call</Button>
        </div>
      </section>
    </div>
  );
}
