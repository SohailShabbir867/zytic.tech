import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import Container from '../ui/Container';
import MotionReveal from '../ui/MotionReveal';

const hoursPerClientPerWeek = 1.45;
const workingWeeksPerYear = 50;
const hourlyLaborCost = 35;
const formatHours = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const formatUsd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function AgencyPlaybookSection() {
  const [clientCount, setClientCount] = useState(16);
  const weeklyHoursSaved = clientCount * hoursPerClientPerWeek;
  const annualHoursSaved = weeklyHoursSaved * workingWeeksPerYear;
  const annualCapacityValue = annualHoursSaved * hourlyLaborCost;

  return (
    <section id="agency-fit" className="scroll-mt-[84px] border-y border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-24">
      <Container size="wide">
        <div className="mx-auto max-w-[1240px]">
          <MotionReveal className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-5">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-deep)] sm:text-[11px]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Capacity estimate</span>
                </div>
                <h3 className="mt-3 font-display text-[24px] font-extrabold leading-tight tracking-editorial text-[var(--text-ink)] sm:text-[30px]">
                  See the time your team could get back.
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-muted)] sm:text-[14px]">
                  Adjust the number of active retainers to model a possible weekly capacity gain.
                </p>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-semibold text-[var(--text-ink)] sm:text-[13.5px]">
                    <label htmlFor="agency-retainer-count">Active retainer clients</label>
                    <output htmlFor="agency-retainer-count" className="font-mono text-[16px] text-[var(--color-brand-deep)] tabular-nums sm:text-[18px]">
                      {clientCount} clients
                    </output>
                  </div>
                  <input
                    id="agency-retainer-count"
                    type="range"
                    min="4"
                    max="60"
                    value={clientCount}
                    onChange={(event) => setClientCount(Number(event.target.value))}
                    className="mt-3 w-full cursor-pointer accent-[#DF4619]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--text-subtle)] sm:text-[11px]">
                    <span>4 clients</span>
                    <span>30 clients</span>
                    <span>60 clients</span>
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-subtle)] sm:text-[11px]">
                    Weekly time reclaimed
                  </p>
                  <p className="mt-3 font-display text-[32px] font-extrabold leading-none tracking-editorial text-[var(--text-ink)] tabular-nums sm:text-[40px]">
                    {formatHours.format(weeklyHoursSaved)} hrs
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-muted)]">
                    Across reporting, follow-ups, and onboarding
                  </p>
                </div>

                <div className="min-w-0 rounded-xl bg-[#141414] p-5 text-white sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F49674] sm:text-[11px]">
                    Annual capacity value
                  </p>
                  <p className="mt-3 break-words font-display text-[32px] font-extrabold leading-none tracking-editorial tabular-nums sm:text-[40px]">
                    {formatUsd.format(annualCapacityValue)}
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/70">
                    {formatHours.format(annualHoursSaved)} estimated hours across the year
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-[11.5px] leading-relaxed text-[var(--text-subtle)]">
              Planning estimate based on {hoursPerClientPerWeek} hours saved per client each week,
              {' '}{workingWeeksPerYear} working weeks, and a blended labor cost of {formatUsd.format(hourlyLaborCost)} USD per hour.
              Actual results depend on your workflows and project scope.
            </p>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
