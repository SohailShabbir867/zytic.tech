import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  siReact, siNextdotjs, siN8n, siFigma, siStripe, siPostgresql, siNodedotjs, siHubspot,
} from 'simple-icons';

const tools = [siReact, siNextdotjs, siN8n, siFigma, siStripe, siPostgresql, siNodedotjs, siHubspot];

export default function TechStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Technologies we use" className="tech-strip">
      <div className="studio-width">
        <h2>Our tech stack</h2>
        <div className="tech-mask">
          <div className={`tech-track${paused ? ' stopped' : ''}`}>
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1}>
                {tools.map(tool => (
                  <li key={tool.slug} className={`tech-${tool.slug}`}>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={tool.path} />
                    </svg>
                    {tool.title}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button type="button" aria-label={paused ? 'Play technology carousel' : 'Pause technology carousel'}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </section>
  );
}
