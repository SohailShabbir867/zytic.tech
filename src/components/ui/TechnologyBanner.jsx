import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  siZapier, siN8n, siMake, siHubspot, siAirtable, siWebflow, siNotion, siGooglesheets,
  siReact, siNextdotjs, siTypescript, siNodedotjs, siWordpress, siFigma,
  siPostgresql, siStripe,
} from 'simple-icons';
import '../../styles/technology-banner.css';

const ROWS = [
  [siZapier, siN8n, siMake, siHubspot, siAirtable, siWebflow, siNotion, siGooglesheets],
  [siReact, siNextdotjs, siTypescript, siNodedotjs, siWordpress, siFigma, siPostgresql, siStripe],
];
const DARK_ICONS = new Set(['nextdotjs', 'notion']);

export default function TechnologyBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="technology-banner about-wrap" aria-labelledby="technology-banner-title">
      <div className="technology-heading">
        <div>
          <p className="technology-eyebrow">OUR TOOLKIT</p>
          <h2 id="technology-banner-title">The tools behind the work<span>.</span></h2>
          <p>From your CRM to your website, we connect the tools your team uses.</p>
        </div>
        <button type="button" className="technology-pause" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Resume technology banner' : 'Pause technology banner'}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>
      <div className={`technology-rows${paused ? ' is-paused' : ''}`}>
        {ROWS.map((row, rowIndex) => (
          <div className="technology-mask" key={rowIndex} tabIndex={0}
            aria-label={rowIndex ? 'Website and design technologies' : 'Automation and CRM technologies'}>
            <div className={`technology-track${rowIndex ? ' reverse' : ''}`}>
              {[0, 1].map(copy => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {row.map(tool => (
                    <li key={tool.slug}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"
                        className={DARK_ICONS.has(tool.slug) ? 'technology-dark-icon' : ''}
                        style={{ color: `#${tool.hex}` }}>
                        <path fill="currentColor" d={tool.path} />
                      </svg>
                      <span>{tool.title}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
