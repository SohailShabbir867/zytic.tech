import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export default function MacScreenFrame({
  url,
  badge,
  activeStepNumber,
  totalSteps,
  children,
}) {
  return (
    <div className="flex-1 min-w-0 flex flex-col justify-center">
      {/* Sleek MacBook Pro / Mac Studio Display Bezel */}
      <div className="relative rounded-[18px] bg-[#09090B] p-[8px] sm:p-[10px] ring-1 ring-white/[0.16] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.14)]">
        {/* Subtle Metallic Top Highlight Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Mac Camera Notch centered on upper screen edge */}
        <div
          aria-hidden="true"
          className="hidden sm:flex absolute left-1/2 -translate-x-1/2 top-[8px] sm:top-[10px] z-30 h-[13px] w-[82px] items-center justify-center rounded-b-[8px] bg-[#09090B]"
        >
          <span className="h-[5px] w-[5px] rounded-full bg-[#1F242D] ring-1 ring-white/10" />
        </div>

        {/* Inner Illuminated Mac Display Glass */}
        <div className="relative flex flex-col rounded-[11px] bg-white overflow-hidden ring-1 ring-black/20">
          {/* Compact macOS Browser / App Chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-stone-200/85 bg-[#F6F5F1] px-3.5 py-2 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56] ring-1 ring-black/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-black/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F] ring-1 ring-black/10" />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-md bg-white border border-stone-200/80 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-ink-muted truncate shadow-[0_1px_1px_rgba(0,0,0,0.03)]">
                <Lock className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                <span className="truncate">{url}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-md bg-stone-200/70 px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wide text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
                {badge}
              </span>
              <span className="font-mono text-[10px] font-semibold text-ink-subtle tabular-nums">
                {activeStepNumber}/{totalSteps}
              </span>
            </div>
          </div>

          {/* Widescreen 16:9 Mac Screen Viewport — exact ratio eliminates vertical whitespace */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[470px] bg-[#F8F7F4] overflow-hidden">
            {children}
          </div>
        </div>
      </div>

      {/* Brushed Aluminum MacBook Lower Lip / Chin */}
      <div aria-hidden="true" className="relative mx-auto w-[94%] select-none">
        <div className="h-[10px] rounded-b-[12px] bg-gradient-to-b from-[#3B3B40] via-[#26262A] to-[#161618] border-x border-b border-white/[0.08] shadow-[0_14px_28px_-6px_rgba(0,0,0,0.75)] flex items-start justify-center">
          <div className="h-[4px] w-[96px] rounded-b-full bg-[#1A1A1D] border-x border-b border-white/10" />
        </div>
        <motion.div
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 0.75 }}
          className="mx-auto h-[2px] w-[72%] rounded-full bg-gradient-to-r from-transparent via-brand/35 to-transparent mt-0.5"
        />
      </div>
    </div>
  );
}
