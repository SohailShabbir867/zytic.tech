import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Clock, Calendar } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import {
  CONTACT_SERVICE_OPTIONS,
  CONTACT_BUDGET_OPTIONS,
} from '../data/pagesContent';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const serviceFromGuide = {
    crm: 'Custom Agency CRM',
    saas: 'Website & SaaS Platform',
    'ai-agents': 'AI Agents & n8n Automations',
    'graphic-design': 'Graphic & Brand Design',
  }[searchParams.get('service')];
  const [selectedServices, setSelectedServices] = useState(() =>
    serviceFromGuide ? [serviceFromGuide] : []
  );
  const [budget, setBudget] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agency: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (serviceFromGuide) setSelectedServices([serviceFromGuide]);
  }, [serviceFromGuide]);

  const toggleService = (service) => {
    setFormError('');
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedServices.length) {
      setFormError('Choose at least one service so we can route your inquiry.');
      return;
    }

    const subject = `Project inquiry: ${selectedServices.join(', ')}`;
    const body = [
      'Hello Zytic team,',
      '',
      `Name: ${formData.name}`,
      `Work email: ${formData.email}`,
      `Agency: ${formData.agency || 'Not provided'}`,
      `Services: ${selectedServices.join(', ')}`,
      `Budget range: ${budget || 'Not provided'}`,
      '',
      'Project goals and current bottlenecks:',
      formData.notes,
    ].join('\n');

    window.location.href = `mailto:hello@zytic.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        art="contact"
        eyebrow="Contact Us"
        titleTop="Let’s plan your"
        titleAccent="next project."
        description="Tell us what you want to build. We’ll use your brief to plan a discovery call and outline the next steps."
      />

      <section className="py-16 sm:py-24 bg-[var(--bg-section)]">
        <Container size="wide">
          <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Studio Info Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[22px] bg-[#141414] text-white p-7 sm:p-8 shadow-editorial">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F49674]">
                  What happens next
                </span>
                <h2 className="mt-3 font-display text-[24px] font-extrabold tracking-tightish">
                  Your 30-minute discovery call
                </h2>
                <ul className="mt-6 space-y-4 text-[14px] text-white/80">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#F49674] mt-0.5">01</span>
                    <span>We review your current CRM, reporting, lead flow, or brand goals.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#F49674] mt-0.5">02</span>
                    <span>We pinpoint the fastest automations &amp; product wins to ship first.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#F49674] mt-0.5">03</span>
                    <span>You leave with a transparent sprint plan, timeline, and fixed milestone quote.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
                <div className="flex items-center gap-3 text-[14px] text-[var(--text-ink)]">
                  <Mail className="w-4 h-4 text-[#DF4619] shrink-0" />
                  <a
                    href="mailto:hello@zytic.studio"
                    className="font-semibold hover:text-[#DF4619] transition-colors"
                  >
                    hello@zytic.studio
                  </a>
                </div>
                <div className="flex items-center gap-3 text-[13.5px] text-[var(--text-muted)]">
                  <Clock className="w-4 h-4 text-[#DF4619] shrink-0" />
                  <span>We’ll reply by email to arrange a call</span>
                </div>
                <div className="flex items-center gap-3 text-[13.5px] text-[var(--text-muted)]">
                  <Calendar className="w-4 h-4 text-[#DF4619] shrink-0" />
                  <span>Share your preferred start date in the brief</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Project Intake Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-10 shadow-editorial">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center"
                    role="status"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="mt-5 font-display text-[26px] font-extrabold text-[var(--text-ink)]">
                      Your email draft is ready.
                    </h3>
                    <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-relaxed text-[var(--text-muted)]">
                      Thanks {formData.name || 'there'} — the draft includes your interest in{' '}
                      <span className="font-semibold text-[var(--text-ink)]">
                        {selectedServices.join(', ')}
                      </span>. Review it in your email app and press Send. Zytic will receive it after you send it.
                    </p>
                    <a
                      href="mailto:hello@zytic.studio"
                      className="mt-4 inline-flex text-[13px] font-semibold text-[var(--color-brand-deep)] underline-offset-4 hover:underline"
                    >
                      Open a new email to hello@zytic.studio
                    </a>
                    <div className="mt-7">
                      <Button
                        variant="secondary"
                        size="md"
                        showArrow={false}
                        onClick={() => setSubmitted(false)}
                      >
                        Send another inquiry
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <fieldset>
                      <legend className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
                        What are we building? (Select all that apply)
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_SERVICE_OPTIONS.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleService(service)}
                              className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                                active
                                  ? 'bg-[#DF4619] text-white shadow-sm'
                                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                      {formError && (
                        <p role="alert" className="mt-2 text-[12px] font-medium text-[#B42318]">
                          {formError}
                        </p>
                      )}
                    </fieldset>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
                        Estimated budget range
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {CONTACT_BUDGET_OPTIONS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={budget === option}
                            onClick={() => setBudget(option)}
                            className={`rounded-xl px-3 py-2.5 font-mono text-[12px] font-semibold transition-colors ${
                              budget === option
                                ? 'bg-[#141414] text-white'
                                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-semibold text-[var(--text-ink)] mb-1.5"
                        >
                          Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Alex Morgan"
                          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-[14px] text-[var(--text-ink)] placeholder:text-[var(--text-subtle)] focus:border-[#DF4619] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-semibold text-[var(--text-ink)] mb-1.5"
                        >
                          Work email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="alex@youragency.com"
                          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-[14px] text-[var(--text-ink)] placeholder:text-[var(--text-subtle)] focus:border-[#DF4619] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-agency"
                        className="block text-[13px] font-semibold text-[var(--text-ink)] mb-1.5"
                      >
                        Agency name &amp; website
                      </label>
                      <input
                        id="contact-agency"
                        type="text"
                        value={formData.agency}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, agency: e.target.value }))
                        }
                        placeholder="Northstar Media — northstarmedia.co"
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-[14px] text-[var(--text-ink)] placeholder:text-[var(--text-subtle)] focus:border-[#DF4619] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-notes"
                        className="block text-[13px] font-semibold text-[var(--text-ink)] mb-1.5"
                      >
                        Tell us about your current bottlenecks or goals
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={4}
                        required
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="We manage 20+ paid media retainers and want a custom CRM + n8n AI lead qualifier..."
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-[14px] text-[var(--text-ink)] placeholder:text-[var(--text-subtle)] focus:border-[#DF4619] focus:outline-none resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      Prepare inquiry email
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
