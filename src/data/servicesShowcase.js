import crm from '../assets/services/crm.webp';
import saas from '../assets/services/saas.webp';
import automation from '../assets/services/ai-agents-workflow.jpg';
import design from '../assets/services/graphic-design.webp';

export const SERVICE_PILLARS = [
  {
    id: 'crm',
    number: '01',
    title: 'Custom agency CRMs',
    description: 'See deals, client work and approvals in one dashboard. We shape the pipeline around how your team wins and manages accounts.',
    tags: ['Client pipelines', 'Retainer tracking', 'Approval queues'],
    image: crm,
    alt: 'A custom CRM with a pipeline chart and client profiles',
  },
  {
    id: 'saas',
    number: '02',
    title: 'Websites & SaaS platforms',
    description: 'Give clients a portal with your own branding, or turn a service you deliver by hand into a subscription product.',
    tags: ['Client portals', 'Analytics', 'Stripe subscriptions'],
    image: saas,
    alt: 'A responsive website shown on a laptop and a phone',
  },
  {
    id: 'ai-agents',
    number: '03',
    title: 'AI agents & automation',
    description: 'Connect your existing apps with n8n. Let an agent prepare client reports, update records and send approvals to the right teammate.',
    tags: ['AI agents', 'n8n workflows', 'CRM & Slack sync'],
    image: automation,
    alt: 'A lead qualification workflow connects a CRM, calendar and client brief',
  },
  {
    id: 'graphic-design',
    number: '04',
    title: 'Brand & graphic design',
    description: 'Carry one visual identity from your first pitch to your client portal. We design logos, campaigns, decks and reusable Figma components.',
    tags: ['Brand identity', 'Paid ad creatives', 'Pitch decks'],
    image: design,
    alt: 'A coordinated brand book, business cards and color swatches',
  },
];
