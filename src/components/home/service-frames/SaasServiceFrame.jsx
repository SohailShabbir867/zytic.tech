import React from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp, CreditCard, Layers, ArrowUpRight } from 'lucide-react';

const WORKSPACES = [
  { name: 'Northstar Media', domain: 'portal.northstar.co', users: '18 seats', mrr: '$1,490' },
  { name: 'Veloce Performance', domain: 'app.velocelabs.io', users: '12 seats', mrr: '$990' },
  { name: 'Kestrel Creative', domain: 'hub.kestrel.studio', users: '9 seats', mrr: '$790' },
  { name: 'Apex Growth Lab', domain: 'client.apexlab.co', users: '15 seats', mrr: '$1,290' },
];

const FUNNEL_STEPS = [
  { label: 'Ad Clicks', count: '48,920', pct: 1 },
  { label: 'Qualified', count: '3,410', pct: 0.68 },
  { label: 'Booked', count: '612', pct: 0.44 },
  { label: 'Retainers', count: '148', pct: 0.26 },
];

export default function SaasServiceFrame() {
  return (
    <div className="flex flex-col h-full w-full bg-[#F2EFEA] text-[#141414] p-5 sm:p-7 lg:p-8 select-none overflow-hidden">
      {/* Top SaaS App Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200/80 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[14px] font-bold text-ink leading-tight">
              Client Portal Pro
            </div>
            <div className="text-[11px] text-ink-subtle">Multi-Tenant Agency SaaS</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1 rounded-lg bg-stone-200/60 p-1 text-[11.5px] font-semibold">
          <span className="rounded-md bg-white px-3 py-1 text-ink shadow-sm">
            Analytics
          </span>
          <span className="px-3 py-1 text-ink-muted">Workspaces</span>
          <span className="px-3 py-1 text-ink-muted">Billing</span>
          <span className="px-3 py-1 text-ink-muted">Domains</span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-[11px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          99.98% Uptime
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left 7 Columns: Live ROAS Chart + Bottom Funnel */}
        <div className="lg:col-span-7 flex flex-col gap-5 min-h-0">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 flex-1 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11.5px] font-medium text-ink-subtle">
                  Attributed Client Revenue (30d)
                </div>
                <div className="mt-1.5 flex items-baseline gap-3">
                  <span className="font-display text-[30px] font-extrabold tracking-editorial text-ink tabular-nums leading-none">
                    $142,800
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FCEBE4] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#C93B12]">
                    <TrendingUp className="w-3.5 h-3.5" />
                    4.8× ROAS
                  </span>
                </div>
              </div>
              <span className="rounded-md bg-ink px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                LIVE SYNC
              </span>
            </div>

            {/* Smooth SVG Area Graph */}
            <div className="mt-4 relative h-[180px] w-full">
              <svg
                viewBox="0 0 420 110"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="roasFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#DF4619" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#DF4619" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[20, 48, 76, 104].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="420"
                    y2={y}
                    stroke="#E2DCD2"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                ))}

                <motion.path
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.55 }}
                  d="M0 92 C 45 84, 75 70, 115 66 C 155 62, 185 48, 225 52 C 265 56, 295 30, 340 24 C 375 19, 398 13, 420 10 L 420 106 L 0 106 Z"
                  fill="url(#roasFill)"
                />
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  d="M0 92 C 45 84, 75 70, 115 66 C 155 62, 185 48, 225 52 C 265 56, 295 30, 340 24 C 375 19, 398 13, 420 10"
                  fill="none"
                  stroke="#DF4619"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="340" cy="24" r="4.5" fill="#141414" stroke="#DF4619" strokeWidth="2" />
              </svg>

              <div className="flex justify-between font-mono text-[9.5px] text-ink-subtle mt-1">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-5">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[12px] font-semibold text-ink">
                Conversion Funnel · White-Label Portal
              </span>
              <span className="font-mono text-[10.5px] text-ink-subtle">Auto-updated</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FUNNEL_STEPS.map((step, idx) => (
                <div
                  key={step.label}
                  className="rounded-xl bg-stone-50 border border-stone-200/70 p-3"
                >
                  <div className="text-[11px] text-ink-subtle">{step.label}</div>
                  <div className="mt-1 font-mono text-[15px] font-bold text-ink tabular-nums">
                    {step.count}
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-stone-200/70 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: step.pct }}
                      transition={{ duration: 0.55, delay: 0.1 + idx * 0.07 }}
                      className="h-full w-full origin-left rounded-full bg-[#DF4619]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Multi-Tenant Client Workspaces + Stripe Billing */}
        <div className="lg:col-span-5 flex flex-col gap-5 min-h-0">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[12.5px] font-semibold text-ink">
                Client Workspaces
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C93B12]">
                Custom Domains
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="divide-y divide-stone-100 my-auto">
              {WORKSPACES.map((ws) => (
                <div
                  key={ws.name}
                  className="flex items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-[13px] font-semibold text-ink truncate">
                        {ws.name}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10.5px] text-ink-subtle truncate">
                      <Globe className="w-3 h-3 shrink-0" />
                      <span>{ws.domain}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-[13px] font-bold text-ink tabular-nums">
                      {ws.mrr}
                    </div>
                    <div className="text-[10.5px] text-ink-subtle">{ws.users}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#141414] text-white p-5 flex items-center justify-between border border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] text-white/65">
                <CreditCard className="w-4 h-4 text-[#F49674]" />
                <span>Stripe SaaS MRR</span>
              </div>
              <div className="mt-1.5 font-display text-[26px] font-bold tabular-nums leading-none">
                $38,400<span className="text-[13px] font-normal text-white/60">/mo</span>
              </div>
            </div>
            <span className="rounded-full bg-[#DF4619]/20 border border-[#DF4619]/45 px-3 py-1 font-mono text-[11px] font-semibold text-[#F49674]">
              +28.4%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
