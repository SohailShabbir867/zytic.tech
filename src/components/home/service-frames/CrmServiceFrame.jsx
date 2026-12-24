import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Users,
  CheckSquare,
  MessageSquare,
  Clock,
  FileText,
  Receipt,
  Search,
  Check,
} from 'lucide-react';

const SIDEBAR_LINKS = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Clients', icon: Users },
  { label: 'Tasks', icon: CheckSquare, count: 4 },
  { label: 'Messages', icon: MessageSquare, count: 3 },
  { label: 'Time', icon: Clock },
  { label: 'Proposals', icon: FileText },
  { label: 'Invoices', icon: Receipt },
];

const CLIENT_PACE = [
  {
    initials: 'HD',
    name: 'Harbor Dental Group',
    status: 'Behind',
    statusClass: 'bg-amber-50 text-amber-700 border-amber-200/70',
    current: 312,
    target: 400,
    percent: 78,
    barColor: 'bg-[#DF4619]',
  },
  {
    initials: 'RF',
    name: 'Riverside Fitness',
    status: 'On pace',
    statusClass: 'bg-[#FCEBE4] text-[#C93B12] border-[#F4C5B3]',
    current: 188,
    target: 200,
    percent: 94,
    barColor: 'bg-[#E58A3C]',
  },
  {
    initials: 'CS',
    name: 'Cloudnest Software',
    status: 'Ahead',
    statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    current: 141,
    target: 120,
    percent: 100,
    barColor: 'bg-[#141414]',
  },
];

const WAITING_ITEMS = [
  {
    title: 'Spring offer email (2 versions)',
    meta: 'Harbor Dental Group · sent 1 day ago',
  },
  {
    title: 'April content calendar',
    meta: 'Harbor Dental Group · sent 2 days ago',
  },
  {
    title: 'Paid social creative pack v3',
    meta: 'Riverside Fitness · sent 3 days ago',
  },
];

const INITIAL_TASKS = [
  { id: 1, title: 'Write 4 nurture emails', client: 'Cloudnest', done: false },
  { id: 2, title: 'Approve Q4 ROAS report', client: 'Riverside', done: true },
  { id: 3, title: 'Brief designer on ad set B', client: 'Harbor Dental', done: false },
];

const LATEST_UPDATES = [
  'Weekly update drafted for Riverside',
  'Invoice #1042 paid · $4,800',
  'Harbor Dental approved spring email',
];

export default function CrmServiceFrame() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <div className="flex h-full w-full bg-[#F5F2EC] text-[#141414] select-none overflow-hidden">
      {/* Inner CRM Sidebar */}
      <aside className="hidden sm:flex w-[184px] lg:w-[205px] shrink-0 flex-col border-r border-[#DCD6CC] bg-[#ECE8E0] p-4">
        <div className="flex items-center gap-2.5 px-2 pb-5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DF4619] text-[11px] font-bold text-white shadow-sm">
            ZY
          </div>
          <span className="text-[13.5px] font-bold tracking-tightish text-ink">
            Your Agency
          </span>
        </div>

        <nav className="space-y-1">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] font-medium ${
                  item.active
                    ? 'bg-white text-ink font-semibold shadow-sm ring-1 ring-black/[0.05]'
                    : 'text-ink-muted'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 opacity-80" strokeWidth={1.9} />
                  <span>{item.label}</span>
                </span>
                {item.count && (
                  <span className="rounded-full bg-stone-200/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                    {item.count}
                  </span>
                )}
              </div>
            );
          })}
        </nav>

        <div className="mt-auto pt-4">
          <div className="rounded-xl bg-stone-100/90 border border-stone-200/70 p-3.5">
            <div className="text-[11px] font-semibold text-ink">Retainer MRR</div>
            <div className="mt-1 font-mono text-[16px] font-bold text-ink tabular-nums">
              $94,200
            </div>
            <div className="mt-0.5 text-[10.5px] font-medium text-emerald-700">
              +18.4% this mo
            </div>
          </div>
        </div>
      </aside>

      {/* Main CRM Workspace */}
      <div className="flex-1 min-w-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-between bg-[#F5F2EC]">
        {/* Top Greeting Row */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11.5px] text-ink-subtle">Monday, 9:02am</div>
            <h3 className="mt-0.5 font-display text-[18px] sm:text-[22px] font-bold tracking-tightish text-ink leading-snug">
              Good morning. 3 things are waiting on clients.
            </h3>
          </div>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50/80 px-4 py-2 text-[12px] text-ink-subtle">
            <Search className="w-3.5 h-3.5" />
            <span>Search clients...</span>
          </div>
        </div>

        {/* Two-Column Dashboard Content */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 flex-1 min-h-0">
          {/* Left 7 Columns: Clients Pace + Tasks */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 min-h-0">
            <div className="rounded-2xl border border-stone-200/80 bg-[#FDFDFB] p-5">
              <div className="flex items-center justify-between text-[11.5px] font-medium text-ink-subtle mb-4">
                <span className="font-semibold text-ink">Clients</span>
                <span>Leads this month</span>
              </div>

              <div className="space-y-4">
                {CLIENT_PACE.map((client, idx) => (
                  <div key={client.name} className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 border border-stone-200/70 text-[11px] font-bold text-ink-muted">
                      {client.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-semibold text-ink truncate">
                          {client.name}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-none ${client.statusClass}`}
                        >
                          {client.status}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-2 flex-1 rounded-full bg-stone-200/70 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: client.percent / 100 }}
                            transition={{
                              duration: 0.6,
                              delay: 0.1 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full w-full origin-left rounded-full ${client.barColor}`}
                          />
                        </div>
                        <span className="font-mono text-[11.5px] font-medium text-ink-muted tabular-nums shrink-0">
                          {client.current} / {client.target}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FDFDFB] p-5 flex-1 flex flex-col justify-between">
              <div className="text-[11.5px] font-medium text-ink-subtle mb-3">
                <span className="font-semibold text-ink">Your tasks today</span> · click to tick off
              </div>
              <div className="space-y-2.5 my-auto">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-stone-100/80 transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors p-0.5 ${
                          task.done
                            ? 'bg-[#DF4619] border-[#DF4619] text-white'
                            : 'border-stone-300 bg-white'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span
                        className={`text-[13px] font-medium truncate ${
                          task.done ? 'line-through text-ink-subtle' : 'text-ink'
                        }`}
                      >
                        {task.title}
                      </span>
                    </span>
                    <span className="text-[11.5px] text-ink-subtle shrink-0">
                      {task.client}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Waiting on Clients + Latest */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 min-h-0">
            <div className="rounded-2xl border border-stone-200/80 bg-[#FDFDFB] p-5">
              <div className="text-[12.5px] font-semibold text-ink mb-3.5">
                Waiting on clients
              </div>
              <div className="space-y-2.5">
                {WAITING_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-stone-100/85 border border-stone-200/60 px-3.5 py-3"
                  >
                    <div className="text-[12.5px] font-semibold text-ink leading-snug truncate">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-subtle truncate">
                      {item.meta}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FDFDFB] p-5 flex-1 flex flex-col justify-between">
              <div className="text-[12.5px] font-semibold text-ink mb-3">Latest</div>
              <ul className="space-y-3 my-auto">
                {LATEST_UPDATES.map((entry) => (
                  <li
                    key={entry}
                    className="flex items-start gap-2.5 text-[12px] leading-snug text-ink-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF4619]" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
