import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, Globe, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/booking.css';

const CAL_URL = 'https://cal.com/sohail-shabbir-mnrcua/30min';

export default function BookingPage() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="booking-page studio-width">
      <div className="booking-intro">
        <p className="kicker"><span className="signal-dot" />Book a discovery call</p>
        <h1>Let’s make something <span>useful.</span></h1>
        <p>Choose a time to tell us about your project. We’ll talk through your goals and the next steps together.</p>
        <div className="booking-facts">
          <span><Clock size={18} aria-hidden="true" />30 minutes</span>
          <span><Video size={18} aria-hidden="true" />Google Meet</span>
          <span><Globe size={18} aria-hidden="true" />Times shown in your local time zone</span>
        </div>
        <p className="booking-other">Prefer to send a project brief? <Link to="/contact">Contact us <ArrowUpRight size={15} aria-hidden="true" /></Link></p>
      </div>

      <div className="booking-card">
        <iframe
          title="Book a 30-minute discovery call with Zytic"
          src={`${CAL_URL}?embed=true&layout=month_view&theme=${theme}`}
          className="booking-frame"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <p className="booking-fallback">Calendar not loading? <a href={CAL_URL} target="_blank" rel="noopener noreferrer">Open Cal.com in a new tab <ArrowUpRight size={14} aria-hidden="true" /></a></p>
      </div>
    </section>
  );
}
