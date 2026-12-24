import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Columns3, LayoutGrid, Maximize2, TrendingUp, Workflow, X } from 'lucide-react';
import { CRM_VIEWS } from '../../data/crmShowcase';
import { Mark } from '../ui/BrandLogo';
import { EDITORIAL_EASE } from '../ui/MotionReveal';
import dashboard from '../../assets/agency-dashboard.svg';
import ReaderDialog from '../ui/ReaderDialog';

const VIEWS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'pipelines', label: 'Pipelines', icon: Columns3 },
  { id: 'agents', label: 'AI agents', icon: Workflow },
];
const TASKS = ['Prepare the Northstar brief', 'Review the client report', 'Share the design files'];

function TaskList() {
  const [done, setDone] = useState([TASKS[1]]);
  function toggle(task) {
    setDone(items => items.includes(task) ? items.filter(item => item !== task) : [...items, task]);
  }

  return (
    <div className="task-list board-card">
      <h4>Team tasks <span aria-live="polite">{done.length} / {TASKS.length} complete</span></h4>
      <div className="task-track"><i style={{ width: `${100 * done.length / TASKS.length}%` }} /></div>
      {TASKS.map(task => (
        <button key={task} type="button" role="checkbox" aria-checked={done.includes(task)}
          onClick={() => toggle(task)}>
          <span>{done.includes(task) && <Check size={13} strokeWidth={3} />}</span>
          {task}
        </button>
      ))}
    </div>
  );
}

function BarChart({ view }) {
  const [month, setMonth] = useState(view.chart[view.chart.length - 1]);
  return (
    <div className="board-card preview-chart">
      <h4>{view.chartTitle}</h4>
      <div className="chart-key">
        <span>{view.legendPrimary}</span>
        <span>{view.legendSecondary}</span>
        <output>{month.month} · {month.totalLabel}</output>
      </div>
      <div className="bar-set">
        {view.chart.map((point, index) => (
          <button key={point.month} type="button"
            aria-label={`${point.month}, ${point.totalLabel}`}
            aria-pressed={point.month === month.month}
            onMouseEnter={() => setMonth(point)}
            onClick={() => setMonth(point)} onFocus={() => setMonth(point)}>
            <span className="bar-stack animate-bar-grow" style={{ animationDelay: `${index * 38}ms` }}>
              <i style={{ height: `${point.open}%` }} />
              <i style={{ height: `${point.won}%` }} />
            </span>
            <span>{point.month}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function InteractiveDashboard({ dismiss }) {
  const [active, setActive] = useState('overview');
  const reduced = useReducedMotion();
  const view = CRM_VIEWS[active];

  return (
    <div className="board">
      <div className="board-header">
        <div className="board-brand"><Mark /> Zytic CRM <span>Sample data</span></div>
        <div role="group" aria-label="Dashboard preview" className="board-views">
          {VIEWS.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} aria-pressed={id === active} onClick={() => setActive(id)}>
              {active === id && <motion.span layoutId="dashboard-tab" transition={{ duration: reduced ? 0 : 0.3 }} />}
              <Icon size={15} />{label}
            </button>
          ))}
        </div>
        <button type="button" className="close-dashboard" onClick={dismiss} aria-label="Close dashboard"><X size={19} /></button>
      </div>
      <div className="board-body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className="board-overview"
            transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <h3>{view.title}</h3>
            <div className="board-metrics">
              <div>
                <p>{view.headlineLabel}</p>
                <strong>{view.headlineMetric}</strong>
                <span><TrendingUp size={14} />{view.delta}</span>
              </div>
              {view.subMetrics.map(metric => (
                <div key={metric.label}>
                  <p>{metric.label}</p>
                  <strong>{metric.value}</strong>
                  <small>{metric.note}</small>
                </div>
              ))}
            </div>
            <BarChart view={view} />
          </motion.div>
        </AnimatePresence>
        <aside>
          <div className="agent-note" key={active}>
            <ArrowUpRight className="shrink-0 text-orange-400" size={30} />
            <div>
              <span>Agent update</span>
              <strong>{view.toast.title}</strong>
              <p>{view.toast.meta}</p>
            </div>
          </div>
          <TaskList />
        </aside>
      </div>
      <div className="board-deals">
        {view.deals.map(deal => (
          <div key={deal.client}>
            <strong>{deal.client}</strong>
            <span>{deal.scope}</span>
            <span className={`deal-stage ${deal.stageTone}`}>{deal.stage}</span>
            <strong>{deal.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CrmDashboardShowcase() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const { openOpportunities, toast } = CRM_VIEWS.overview;
  return (
    <section className="studio-width crm-hero" id="dashboard" aria-label="Sample CRM dashboard">
      <motion.button type="button" className="crm-preview" onClick={() => setExpanded(true)}
        aria-label="Open interactive CRM dashboard with sample data" aria-haspopup="dialog"
        initial={reduced ? false : { y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }} transition={{ ease: EDITORIAL_EASE, duration: 0.65, delay: 0.14 }}>
        <span className="crm-window">
          <img src={dashboard} width="960" height="460" alt="Sales overview with pipeline value of $284,600 and monthly deal totals" />
        </span>
        <span className="crm-stat">
          <span>{openOpportunities.title}</span>
          <span>
            <strong>{openOpportunities.count}</strong>
            <span className="stat-bars" aria-hidden="true">
              {openOpportunities.bars.map((value, index) => (
                <i key={index} style={{ height: `${value}%`, animationDelay: `${0.5 + index * 0.06}s` }} />
              ))}
            </span>
          </span>
        </span>
        <span className="crm-notice">
          <span><ArrowUpRight strokeWidth={2} /></span>
          <span><strong>{toast.title}</strong><small>Sales pipeline  ·  Just now</small></span>
        </span>
        <span className="expand-dashboard"><Maximize2 size={17} /><span>Explore dashboard</span></span>
      </motion.button>
      <AnimatePresence>
        {expanded && (
          <ReaderDialog label="Interactive CRM preview" dismiss={() => setExpanded(false)}>
            <InteractiveDashboard dismiss={() => setExpanded(false)} />
          </ReaderDialog>
        )}
      </AnimatePresence>
    </section>
  );
}
