import React from 'react';
import { Sparkles, ArrowUpRight, Star } from 'lucide-react';

const SWATCHES = [
  { hex: '#141414', name: 'Obsidian', bg: 'bg-[#141414]', text: 'text-white' },
  { hex: '#DF4619', name: 'Vermilion', bg: 'bg-[#DF4619]', text: 'text-white' },
  { hex: '#F49674', name: 'Soft Coral', bg: 'bg-[#F49674]', text: 'text-[#141414]' },
  { hex: '#F2EFEA', name: 'Warm Paper', bg: 'bg-[#F2EFEA] border border-[#DCD6CC]', text: 'text-[#141414]' },
];

const TYPE_SCALE = [
  { role: 'Display', spec: '48px / 52px', sizeClass: 'text-[22px] font-extrabold' },
  { role: 'Heading', spec: '28px / 34px', sizeClass: 'text-[16px] font-bold' },
  { role: 'Body', spec: '16px / 24px', sizeClass: 'text-[13px] font-medium text-[#4D4A44]' },
  { role: 'Caption', spec: '12px / 16px', sizeClass: 'text-[11px] font-mono text-[#767168]' },
];

export default function GraphicDesignServiceFrame() {
  return (
    <div className="h-full w-full bg-[#EAE5DD] text-[#141414] p-4 sm:p-6 select-none overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 grid-rows-2 gap-4 h-full">
        {/* TOP-LEFT: Brand Identity & Geometric Grid Specimen */}
        <div className="lg:col-span-7 rounded-2xl border border-[#DCD6CC] bg-[#FAF8F5] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFEBE4]">
            <span className="font-display text-[13px] font-bold text-[#141414]">
              Brand Identity
            </span>
            <span className="font-mono text-[10.5px] tracking-wider text-[#767168]">
              SYSTEM / IDENTITY / 01
            </span>
          </div>

          <div className="flex-1 flex items-center justify-around gap-6 py-3">
            {/* Swiss Geometric Logo Construction Grid */}
            <div className="relative h-[150px] w-[150px] sm:h-[172px] sm:w-[172px] shrink-0 rounded-xl border border-[#DCD6CC] bg-[#F2EFEA] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(20,20,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.06) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <svg width="96" height="82" viewBox="0 0 26 22" fill="none" className="relative z-10">
                <polygon points="0.8,3.2 5.4,1.8 9.2,18.8 4.6,20.2" fill="#141414" />
                <polygon points="8.3,2.2 12.9,0.8 16.7,17.8 12.1,19.2" fill="#D43B12" />
                <polygon points="15.8,1.4 20.4,0 24.2,17 19.6,18.4" fill="#F27247" />
              </svg>
              <span className="absolute top-1.5 right-2 font-mono text-[9px] text-[#767168]">
                16×16
              </span>
            </div>

            {/* Editorial Typography Specimen */}
            <div className="min-w-0">
              <div className="font-display text-[32px] sm:text-[40px] font-extrabold tracking-editorial leading-[1.02] text-[#141414]">
                Aa Bb —
              </div>
              <div className="font-display text-[26px] sm:text-[34px] font-extrabold tracking-editorial leading-[1.06] text-[#141414]">
                Brand System
              </div>
              <div className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold tracking-editorial leading-none text-[#DF4619]">
                2026
              </div>
            </div>
          </div>
        </div>

        {/* TOP-RIGHT: Digital Ad Campaign Cards */}
        <div className="lg:col-span-5 rounded-2xl border border-[#DCD6CC] bg-[#FAF8F5] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFEBE4]">
            <span className="font-display text-[13px] font-bold text-[#141414]">
              Digital Ad Campaign
            </span>
            <span className="font-mono text-[10px] text-[#C93B12] font-semibold">
              PAID SOCIAL KIT
            </span>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-3.5 pt-3.5">
            {/* Vermilion Ad Card */}
            <div className="rounded-xl border border-[#E6D5CC] bg-[#F2EFEA] p-3 flex flex-col justify-between">
              <div className="rounded-lg bg-gradient-to-br from-[#C93B12] via-[#DF4619] to-[#F27247] p-3 flex flex-col justify-between h-[106px] relative overflow-hidden">
                <span className="self-end inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[9.5px] font-bold text-[#141414] shadow-sm">
                  4.9
                  <Star className="w-2.5 h-2.5 fill-[#DF4619] text-[#DF4619]" />
                </span>
                <Sparkles className="w-8 h-8 text-white/90" />
              </div>
              <div className="mt-2.5">
                <div className="font-display text-[14px] font-extrabold text-[#141414]">
                  Scale Faster.
                </div>
                <div className="mt-2 rounded-full bg-[#DF4619] py-1 text-center font-mono text-[9.5px] font-semibold text-white">
                  EXPLORE
                </div>
              </div>
            </div>

            {/* Dark Obsidian + Coral Ad Card */}
            <div className="rounded-xl bg-[#141414] p-3 flex flex-col justify-between text-white">
              <div className="rounded-lg bg-[#1F1D1B] border border-[#DF4619]/30 p-3 flex items-center justify-center h-[106px]">
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="h-7 w-7 rounded-md bg-[#DF4619]" />
                  <span className="h-7 w-7 rounded-full bg-[#FAF8F5]" />
                  <span className="h-7 w-7 rounded-full bg-[#F49674]" />
                  <span className="h-7 w-7 rounded-md bg-white/10 border border-[#DF4619]/40" />
                </div>
              </div>
              <div className="mt-2.5">
                <div className="font-display text-[14px] font-extrabold text-white">
                  Built to Convert.
                </div>
                <div className="mt-2 rounded-full bg-[#F49674] py-1 text-center font-mono text-[9.5px] font-bold text-[#141414]">
                  GET STARTED
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM-LEFT: Original Editorial Color Palette & Design Tokens */}
        <div className="lg:col-span-7 rounded-2xl border border-[#DCD6CC] bg-[#FAF8F5] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFEBE4]">
            <span className="font-display text-[13px] font-bold text-[#141414]">
              Color Palette &amp; Design Tokens
            </span>
            <span className="font-mono text-[10px] text-[#767168]">TOKENS.CSS</span>
          </div>

          <div className="flex-1 grid grid-cols-12 gap-5 pt-4 items-center">
            <div className="col-span-6 grid grid-cols-2 gap-2.5">
              {SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className={`rounded-xl p-3 flex flex-col justify-between h-[78px] ${swatch.bg} ${swatch.text}`}
                >
                  <span className="font-mono text-[11.5px] font-bold">{swatch.hex}</span>
                  <span className="text-[11px] font-medium opacity-85">{swatch.name}</span>
                </div>
              ))}
            </div>

            <div className="col-span-6 divide-y divide-[#EFEBE4]">
              {TYPE_SCALE.map((row) => (
                <div key={row.role} className="flex items-baseline justify-between py-2 first:pt-0 last:pb-0">
                  <span className={`font-display ${row.sizeClass}`}>{row.role}</span>
                  <span className="font-mono text-[10.5px] text-[#767168]">{row.spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM-RIGHT: Agency Pitch Deck & Social Kit */}
        <div className="lg:col-span-5 rounded-2xl border border-[#DCD6CC] bg-[#FAF8F5] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFEBE4]">
            <span className="font-display text-[13px] font-bold text-[#141414]">
              Agency Pitch Deck &amp; Social Kit
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#C93B12]" />
          </div>

          <div className="flex-1 grid grid-cols-3 gap-2.5 pt-4">
            <div className="rounded-lg bg-[#DF4619] p-2.5 flex flex-col justify-between">
              <span className="font-mono text-[8.5px] font-bold text-white">SLIDE 01</span>
              <div className="space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-white" />
                <div className="h-1 w-1/2 rounded bg-white/55" />
              </div>
            </div>
            <div className="rounded-lg bg-[#141414] p-2.5 flex flex-col justify-between">
              <span className="font-mono text-[8.5px] font-semibold text-[#F49674]">SLIDE 02</span>
              <div className="grid grid-cols-2 gap-1">
                <div className="h-5 rounded bg-white/10" />
                <div className="h-5 rounded bg-[#DF4619]/45" />
              </div>
            </div>
            <div className="rounded-lg bg-[#F2EFEA] border border-[#DCD6CC] p-2.5 flex flex-col justify-between">
              <span className="font-mono text-[8.5px] text-[#767168]">SLIDE 03</span>
              <div className="flex items-end gap-1 h-8">
                <span className="flex-1 h-3 rounded-t bg-[#E6C5B8]" />
                <span className="flex-1 h-5 rounded-t bg-[#F49674]" />
                <span className="flex-1 h-7 rounded-t bg-[#DF4619]" />
                <span className="flex-1 h-8 rounded-t bg-[#141414]" />
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-[#F2EFEA] border border-[#DCD6CC] p-2.5 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#141414]">24 Ad Variants</div>
                <div className="text-[9.5px] text-[#767168]">Meta · LinkedIn · Stories</div>
              </div>
              <span className="rounded-md bg-[#FCEBE4] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#C93B12]">
                FIGMA
              </span>
            </div>
            <div className="rounded-lg bg-[#141414] p-2.5 flex items-center justify-center">
              <span className="font-mono text-[10px] font-bold text-[#F49674]">ICONS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
