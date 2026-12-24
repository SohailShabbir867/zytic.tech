import React from 'react';
import { motion } from 'framer-motion';
import {
  Webhook,
  Sparkles,
  Brain,
  Database,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Play,
  Layers,
} from 'lucide-react';

export default function AiAgentsServiceFrame() {
  return (
    <div
      className="flex flex-col h-full w-full bg-[#EFEBE4] text-[#141414] select-none overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(rgba(20, 20, 20, 0.12) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Top n8n-Style Workflow Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#DCD6CC] bg-[#FAF8F5]/95 backdrop-blur-sm px-5 py-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-[14px] sm:text-[15px] font-bold tracking-tightish text-[#141414] truncate">
            Agency AI Lead &amp; Reporting Flow
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active · 24/7
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline font-mono text-[11px] text-[#767168]">
            100% · Auto-saved
          </span>
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#141414] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm">
            <Play className="w-3 h-3 text-[#F49674] fill-[#F49674]" />
            <span>Execute Workflow</span>
          </div>
        </div>
      </div>

      {/* Interactive Node Graph Canvas */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center p-4 sm:p-6">
        <div className="relative w-full max-w-[1060px] h-[420px] sm:h-[460px]">
          {/* Bezier SVG Wires with Animated Vermilion Data Pulses */}
          <svg
            viewBox="0 0 1060 460"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Trigger -> AI Agent */}
            <path
              d="M 272 200 C 325 200, 340 200, 392 200"
              stroke="#DF4619"
              strokeWidth="2.5"
            />
            <motion.circle
              r="4.5"
              fill="#DF4619"
              initial={{ cx: 272, cy: 200, opacity: 0 }}
              animate={{ cx: [272, 392], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* AI Agent -> Top Right CRM */}
            <path
              d="M 656 200 C 718 200, 718 100, 780 100"
              stroke="#DF4619"
              strokeWidth="2.5"
            />
            <motion.circle
              r="4"
              fill="#F49674"
              initial={{ opacity: 0 }}
              animate={{
                cx: [656, 718, 780],
                cy: [200, 150, 100],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* AI Agent -> Mid Right Calendar */}
            <path
              d="M 656 200 C 718 200, 718 200, 780 200"
              stroke="#9C958B"
              strokeWidth="2"
            />

            {/* AI Agent -> Bottom Right Slack */}
            <path
              d="M 656 200 C 718 200, 718 300, 780 300"
              stroke="#9C958B"
              strokeWidth="2"
            />

            {/* Hanging Sub-node Connectors */}
            <path
              d="M 455 244 C 455 292, 385 292, 385 338"
              stroke="#AEA79C"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <path
              d="M 524 244 L 524 338"
              stroke="#AEA79C"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <path
              d="M 593 244 C 593 292, 663 292, 663 338"
              stroke="#AEA79C"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          </svg>

          {/* NODE 1: Left Trigger */}
          <div className="absolute left-[2%] top-[156px] w-[24%] min-w-[205px] rounded-2xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-[0_12px_30px_-10px_rgba(20,20,20,0.12)] overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-[#DF4619]" />
            <div className="flex items-center justify-between gap-2.5 p-4 pl-5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEBE4] text-[#C93B12]">
                  <Webhook className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#141414] truncate">
                    Meta Lead Webhook
                  </div>
                  <div className="text-[11px] text-[#767168]">Trigger · Instant</div>
                </div>
              </div>
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
            </div>
          </div>

          {/* NODE 2: Center Featured Dark AI Agent Hub */}
          <div className="absolute left-[37%] top-[150px] w-[25%] min-w-[240px] rounded-2xl bg-[#141414] text-white border border-white/15 shadow-[0_22px_50px_-14px_rgba(20,20,20,0.45)] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DF4619]/20 border border-[#DF4619]/40 text-[#F49674]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-white truncate">
                    AI Lead Qualifier Agent
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="rounded bg-[#DF4619]/25 px-1.5 py-0.5 font-mono text-[9.5px] text-[#F49674]">
                      Agent
                    </span>
                    <span className="text-[10.5px] text-white/60">Lead Gen</span>
                  </div>
                </div>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399] shrink-0" />
            </div>
          </div>

          {/* HANGING SUB-NODES */}
          <div className="absolute left-[29%] top-[338px] w-[14.5%] min-w-[132px] rounded-xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-3 py-2.5 flex items-center gap-2.5">
            <Brain className="w-4 h-4 text-[#C93B12] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11.5px] font-bold text-[#141414] truncate">LLM Model</div>
              <div className="text-[10px] text-[#767168] truncate">Gemini / Claude</div>
            </div>
          </div>

          <div className="absolute left-[44.5%] top-[338px] w-[14.5%] min-w-[132px] rounded-xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-3 py-2.5 flex items-center gap-2.5">
            <Database className="w-4 h-4 text-[#C93B12] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11.5px] font-bold text-[#141414] truncate">CRM Memory</div>
              <div className="text-[10px] text-[#767168] truncate">Client context</div>
            </div>
          </div>

          <div className="absolute left-[60%] top-[338px] w-[14.5%] min-w-[138px] rounded-xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-3 py-2.5 flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-[#C93B12] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11.5px] font-bold text-[#141414] truncate">Calendar Tool</div>
              <div className="text-[10px] text-[#767168] truncate">Live slots</div>
            </div>
          </div>

          {/* RIGHT ACTION BRANCHES */}
          <div className="absolute right-[2%] top-[60px] w-[24.5%] min-w-[215px] rounded-2xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-4 py-3.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCEBE4] text-[#C93B12]">
                <Layers className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[12.5px] font-bold text-[#141414] truncate">
                  Update Agency CRM
                </div>
                <div className="text-[10.5px] text-[#767168]">Zytic CRM / HubSpot</div>
              </div>
            </div>
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          </div>

          <div className="absolute right-[2%] top-[160px] w-[24.5%] min-w-[215px] rounded-2xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-4 py-3.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFEBE4] text-[#141414]">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[12.5px] font-bold text-[#141414] truncate">
                  Book Discovery Call
                </div>
                <div className="text-[10.5px] text-[#767168]">Cal.com / Calendly</div>
              </div>
            </div>
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          </div>

          <div className="absolute right-[2%] top-[260px] w-[24.5%] min-w-[215px] rounded-2xl bg-[#FAF8F5] border border-[#DCD6CC] shadow-sm px-4 py-3.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFEBE4] text-[#141414]">
                <MessageSquare className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[12.5px] font-bold text-[#141414] truncate">
                  Send Slack &amp; Brief
                </div>
                <div className="text-[10.5px] text-[#767168]">#agency-leads</div>
              </div>
            </div>
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          </div>
        </div>
      </div>

      {/* Bottom Live Execution Status Bar */}
      <div className="px-5 pb-4 flex justify-center shrink-0">
        <div className="inline-flex flex-wrap items-center gap-3 rounded-xl bg-[#FAF8F5] border border-[#DCD6CC] px-4 py-2 shadow-sm text-[12px]">
          <span className="inline-flex items-center gap-2 font-medium text-[#141414]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Execution #1,284 succeeded in <span className="font-mono font-semibold text-[#C93B12]">1.4s</span>
          </span>
          <span className="text-[#C9C1B4]">·</span>
          <span className="text-[#4D4A44]">39 meetings booked this week</span>
          <span className="hidden sm:inline rounded-md bg-[#EFEBE4] border border-[#DCD6CC] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#141414]">
            Live Logs
          </span>
        </div>
      </div>
    </div>
  );
}
