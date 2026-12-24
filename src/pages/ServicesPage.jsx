import React from 'react';
import { Check, Clock } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import MotionReveal from '../components/ui/MotionReveal';
import CtaSection from '../components/home/CtaSection';
import ServiceArt from '../components/services/ServiceArt';
import AgencyPlaybookSection from '../components/services/AgencyPlaybookSection';
import { SERVICE_DETAILS } from '../data/pagesContent';

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        art="services"
        eyebrow="Services"
        titleTop="Software and design"
        titleAccent="for your agency."
        description="From your first client dashboard to a complete SaaS product, choose the design and engineering help you need."
      >
        <div className="flex flex-wrap gap-2.5">
          {SERVICE_DETAILS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-semibold text-[var(--text-ink)] hover:border-[#DF4619] hover:text-[var(--color-brand-deep)] transition-colors"
            >
              <span className="font-mono text-[11px] text-[var(--color-brand-deep)]">
                {s.number}
              </span>
              <span>{s.title}</span>
            </a>
          ))}
          <a
            href="#agency-fit"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-semibold text-[var(--text-ink)] transition-colors hover:border-[#DF4619] hover:text-[var(--color-brand-deep)]"
          >
            <span className="font-mono text-[11px] text-[var(--color-brand-deep)]">05</span>
            <span>Capacity estimate</span>
          </a>
        </div>
      </PageHero>


      <div id="service-offerings" className="scroll-mt-[84px] divide-y divide-[var(--border-subtle)]">
        {SERVICE_DETAILS.map((service, idx) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-20 sm:py-24 scroll-mt-[84px] ${
              idx % 2 === 1 ? 'bg-[var(--bg-section)]' : 'bg-[var(--bg-canvas)]'
            }`}
          >
            <Container size="wide">
              <div className="mx-auto max-w-[1240px]">
                <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] font-bold text-[var(--color-brand-deep)]">
                        {service.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        <Clock className="w-3 h-3 text-[#DF4619]" />
                        {service.timeline}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-[30px] sm:text-[38px] font-extrabold tracking-editorial leading-[1.08] text-[var(--text-ink)]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-[15.5px] font-semibold text-[var(--color-brand-deep)]">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[var(--text-muted)]">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] font-medium text-[var(--text-ink)]"
                        >
                          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#DF4619]/15 text-[#DF4619] p-0.5">
                            <Check className="w-3 h-3" strokeWidth={2.6} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Button to={`/contact?service=${service.id}`} variant="primary" size="md">
                        Plan this service
                      </Button>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${idx % 2 ? 'lg:-order-1' : ''}`}>
                    <ServiceArt id={service.id} />
                    {service.id === 'crm' && (
                      <div className="mt-5 text-center">
                        <Button variant="secondary" to="/#dashboard">Try the dashboard preview</Button>
                      </div>
                    )}
                  </div>
                </MotionReveal>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <AgencyPlaybookSection />
      <div className="pt-16 bg-[var(--bg-canvas)]">
        <CtaSection />
      </div>
    </div>
  );
}
