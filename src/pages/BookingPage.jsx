import React, { useEffect, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { ArrowUpRight, CalendarDays, ChevronDown, ChevronRight, Globe2, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/booking.css';

const calLink = 'sohail-shabbir-mnrcua/30min';
const calendarOptions = { layout: 'month_view' };
const namespace = 'zytic-discovery';
// Cal.com renders the form in its own frame. These theme variables keep
// the controls readable and give the notes field more room on both themes.
const calendarSizing = {
  spacing: 'clamp(0.3rem, 1.7vw, 0.375rem)',
  'text-base': '1.125rem',
  'text-sm': '1.0625rem',
};

function keepCalendarAutoSized(event) {
  // Cal sizes this frame to its content. A second document scrollbar can
  // change the available width and trigger another resize at fractional zoom.
  if (event.target instanceof HTMLIFrameElement) {
    event.target.setAttribute('scrolling', 'no');
  }
}

export default function BookingPage() {
  const [showDetails, setShowDetails] = useState(false);
  useEffect(() => {
    let active = true;
    let observer;
    getCalApi({ namespace }).then((cal) => {
      if (!active) return;
      const applyTheme = () => cal('ui', {
        theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
        hideEventTypeDetails: !showDetails,
        cssVarsPerTheme: {
          light: { ...calendarSizing, 'cal-brand': '#bb3509', 'cal-brand-text': '#ffffff' },
          dark: { ...calendarSizing, 'cal-brand': '#ff966c', 'cal-brand-text': '#191b19' },
        },
      });
      applyTheme();
      observer = new MutationObserver(applyTheme);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    });
    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [showDetails]);

  return (
    <div className="booking-page studio-width">
      <nav className="booking-crumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">Book a call</span>
      </nav>
      <div className="booking-desk">
        <section className="booking-cover" aria-labelledby="booking-title">
          <div className="booking-intro">
            <p className="booking-location"><Video size={16} aria-hidden="true" />Google Meet</p>
            <h1 id="booking-title">Discovery <em>call.</em></h1>
            <p className="booking-summary">Tell us what you’re building or where your team gets stuck. We’ll talk through what to tackle first.</p>
          </div>
          <div className="booking-duration" aria-label="Call duration: 30 minutes" role="img">
            <div className="booking-digits" aria-hidden="true"><span>3</span><span>0</span></div>
            <span className="booking-unit" aria-hidden="true">minutes</span>
          </div>
          <div className="booking-host">
            <span className="booking-monogram" aria-hidden="true">SS</span>
            <p><span>Your host</span><strong>Sohail Shabbir</strong></p>
          </div>
        </section>
        <section className="booking-scheduler" aria-labelledby="scheduler-title" onLoadCapture={keepCalendarAutoSized}>
          <header className="booking-toolbar">
            <span className="booking-calendar-icon"><CalendarDays size={24} aria-hidden="true" /></span>
            <div><h2 id="scheduler-title">Schedule your call</h2>
              <button className="booking-details" type="button" aria-expanded={showDetails} aria-controls="booking-calendar"
                onClick={() => setShowDetails((open) => !open)}>
                <Globe2 size={15} aria-hidden="true" />Time zone &amp; details<ChevronDown size={14} aria-hidden="true" />
              </button>
            </div>
            <a className="booking-external" href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer">Cal.com <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
          </header>
          <Cal id="booking-calendar" className="booking-widget" namespace={namespace} calLink={calLink} config={calendarOptions} />
        </section>
      </div>
      <p className="booking-contact">Prefer to write? <Link to="/contact">Send a project brief <ArrowUpRight size={15} aria-hidden="true" /></Link></p>
    </div>
  );
}
