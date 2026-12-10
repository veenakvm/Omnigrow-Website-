import { DEMO_URL, SALES_EMAIL } from '../lib/links';

export interface BotAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface BotAnswer {
  text: string;
  actions?: BotAction[];
}

interface Entry {
  keys: string[];
  answer: BotAnswer;
}

const demo: BotAction = { label: 'Book a demo', href: DEMO_URL, external: true };
const pricing: BotAction = { label: 'See pricing', href: '#pricing' };
const email: BotAction = { label: 'Email us', href: `mailto:${SALES_EMAIL}`, external: true };

// Everything the assistant knows comes from what is written on this website.
export const KNOWLEDGE: Entry[] = [
  {
    keys: ['show me around', 'guide', 'tour', 'navigate', 'where', 'direction', 'directions', 'sections', 'menu', 'find', 'go to'],
    answer: {
      text: "Happy to guide you! Here's what's on this page. Tap a button and I'll take you there:",
      actions: [
        { label: '1. Growth engines', href: '#verticals' },
        { label: 'SaaS page', href: '/saas' },
        { label: 'GTM page', href: '/gtm' },
        { label: 'PaaS page', href: '/paas' },
        { label: '2. About OmniGrow', href: '#about' },
        { label: '3. Features', href: '#toolkit' },
        { label: '4. Free demo steps', href: '#how' },
        { label: '5. Pricing', href: '#pricing' },
        { label: '6. Contact', href: '#contact' },
      ],
    },
  },
  {
    keys: ['what is omnigrow', 'about omnigrow', 'who are you', 'what do you do', 'tell me about', 'omnigrow', 'company'],
    answer: {
      text: 'OmniGrow is one platform to find leads, close sales and grow profit. We combine scalable coaching, new-age automation and intelligent sales systems: human insight plus AI efficiency, so business owners spend less time chasing and more time growing.',
      actions: [{ label: 'Read more', href: '#about' }, demo],
    },
  },
  {
    keys: ['vertical', 'growth engine', 'engines', 'services', 'offer', 'products', 'what can you', 'three'],
    answer: {
      text: 'OmniGrow has three growth engines:\n• SaaS: live now. Our complete growth platform.\n• GTM Strategy: live now. We help you with your go-to-market (GTM) and build a GTM tool for your business.\n• PaaS (Platform as a Service) for interior designers and architects: coming soon.',
      actions: [{ label: 'Take me there', href: '#verticals' }, demo],
    },
  },
  {
    keys: ['saas', 'platform', 'software', 'live'],
    answer: {
      text: 'OmniGrow SaaS is live today. It brings CRM, AI coaching, sales automation, analytics & reports, workflows, a finance suite and multi-channel marketing into one place, with AI doing the heavy lifting.',
      actions: [{ label: 'Why OmniGrow SaaS', href: '/saas' }, demo, pricing],
    },
  },
  {
    keys: ['gtm', 'go to market', 'go-to-market', 'strategy', 'gtm tool', 'go-to-market help'],
    answer: {
      text: 'GTM Strategy is live now. We help you with your go-to-market (GTM): how you reach the right customers and grow, We build a GTM tool made just for your business. Send us an enquiry and our team will get back to you.',
      actions: [{ label: 'Enquire about GTM', href: '/gtm#gtm-enquire' }, { label: 'Why OmniGrow for GTM', href: '/gtm' }],
    },
  },
  {
    keys: ['paas', 'platform as a service', 'interior', 'architect', 'architects', 'interior designer', 'designers'],
    answer: {
      text: 'PaaS (Platform as a Service) is our upcoming growth engine for interior designers and architects. It is coming soon, and details will be shared when it launches. You can ask to be notified by email.',
      actions: [{ label: 'PaaS page', href: '/paas' }, { label: 'Get notified', href: `mailto:${SALES_EMAIL}?subject=Notify%20me%20about%20PaaS`, external: true }],
    },
  },
  {
    keys: ['feature', 'toolkit', 'tools', 'include', 'what does it do'],
    answer: {
      text: 'The OmniGrow toolkit has six parts:\n1. AI-powered business coaching\n2. Smart lead generation\n3. Intelligent sales automation\n4. Performance analytics\n5. Workflow automation\n6. Multi-channel marketing',
      actions: [{ label: 'View the toolkit', href: '#toolkit' }],
    },
  },
  {
    keys: ['lead', 'leads', 'prospect', 'pipeline', 'enquir', 'crm'],
    answer: {
      text: 'Smart lead generation captures, qualifies and nurtures leads automatically, so your pipeline stays full of good prospects. Leads are managed in the built-in CRM.',
      actions: [demo],
    },
  },
  {
    keys: ['sales automation', 'follow up', 'follow-up', 'followup', 'closing', 'deal'],
    answer: {
      text: 'Intelligent sales automation runs your follow-ups on their own, from first contact to closed deal, so no conversation goes cold.',
      actions: [demo],
    },
  },
  {
    keys: ['coach', 'coaching', 'ai', 'artificial intelligence', 'assistant'],
    answer: {
      text: 'AI-powered business coaching gives you personal strategies and insights from AI that learns and adapts to your business.',
      actions: [demo],
    },
  },
  {
    keys: ['analytic', 'report', 'dashboard', 'numbers', 'metrics', 'revenue'],
    answer: {
      text: 'Performance analytics shows your leads, conversion rates and revenue on one live dashboard, so you know what is working.',
      actions: [demo],
    },
  },
  {
    keys: ['workflow', 'automate', 'automation', 'repetitive', 'manual'],
    answer: {
      text: 'Workflow automation turns repetitive tasks into workflows that save hours of manual work every day.',
      actions: [demo],
    },
  },
  {
    keys: ['marketing', 'email', 'sms', 'social media', 'campaign', 'multi-channel', 'multichannel'],
    answer: {
      text: 'Multi-channel marketing lets you run email, SMS, social and web campaigns from one place.',
      actions: [demo],
    },
  },
  {
    keys: ['finance', 'invoice', 'payment', 'billing'],
    answer: {
      text: 'A finance suite is part of OmniGrow SaaS. For the details of what it covers, the best way is a quick demo with our team.',
      actions: [demo],
    },
  },
  {
    keys: ['price', 'pricing', 'cost', 'plan', 'plans', 'how much', 'fee', 'charges', 'rupees', '₹'],
    answer: {
      text: 'Our plans:\n• Basic: ₹7,999/month. Essential automation tools, basic analytics, email support, up to 5 users.\n• Advance (recommended): ₹11,999/month. Advanced automation suite, advanced analytics & reporting, custom integrations & API access, priority support, up to 20 users.\n• Enterprise: custom pricing. Everything in Advance, unlimited users, a dedicated account manager, custom development & white-label.\nThese are OmniGrow SaaS plans. For GTM Strategy, please send us an enquiry.',
      actions: [pricing, demo],
    },
  },
  {
    keys: ['basic'],
    answer: {
      text: 'The Basic plan is ₹7,999/month: essential automation tools, basic analytics, email support and up to 5 users. It suits startups and small businesses.',
      actions: [demo],
    },
  },
  {
    keys: ['advance', 'advanced', 'recommended'],
    answer: {
      text: 'The Advance plan is ₹11,999/month and is our recommended plan: advanced automation suite, advanced analytics & reporting, custom integrations & API access, priority support and up to 20 users.',
      actions: [demo],
    },
  },
  {
    keys: ['custom', 'customised', 'customized', 'enterprise', 'white label', 'white-label', 'unlimited'],
    answer: {
      text: 'The Enterprise plan is tailored for larger organisations: everything in Advance, unlimited users, a dedicated account manager, custom development and white-label options. Send us an enquiry and our team will get back to you.',
      actions: [{ label: 'Send an enquiry', href: '/#enquire' }],
    },
  },
  {
    keys: ['demo', 'book', 'appointment', 'meeting', 'call', 'schedule', 'calendar', 'consultation', 'trial'],
    answer: {
      text: 'You can book a free demo on our calendar. In the demo we do:\n1. Business analysis of your current setup\n2. A custom strategy for your goals and budget\n3. A live demo for your industry\n4. A Q&A session: ask anything',
      actions: [{ label: 'See the demo steps', href: '#how' }, demo],
    },
  },
  {
    keys: ['contact', 'reach', 'phone', 'talk to', 'human', 'support', 'help me', 'mail'],
    answer: {
      text: `You can email our team at ${SALES_EMAIL}, or book a free demo on our calendar.`,
      actions: [email, demo],
    },
  },
  {
    keys: ['linkedin', 'instagram', 'youtube', 'twitter', 'x', 'follow', 'socials', 'social media page'],
    answer: {
      text: 'You can follow OmniGrow on LinkedIn, Instagram, X and YouTube. The links are in the "Follow OmniGrow" section and at the bottom of the page.',
      actions: [{ label: 'Go to socials', href: '#follow' }],
    },
  },
  {
    keys: ['refund', 'terms', 'privacy', 'policy'],
    answer: {
      text: 'Our Terms & Conditions, Refund Policy and Privacy Policy are linked at the bottom of every page.',
      actions: [{ label: 'Privacy Policy', href: '/page/privacy-policy' }],
    },
  },
];

const GREETING_WORDS = ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening', 'good afternoon'];
const THANKS_WORDS = ['thank', 'thanks', 'great', 'awesome', 'ok', 'okay', 'cool'];

export const WELCOME: BotAnswer = {
  text: "Hi! I'm the OmniGrow AI Assistant. Ask me about our SaaS platform, features, pricing or booking a free demo. Not sure where to start? Tap “Show me around” and I'll guide you through the page.",
};

export const SUGGESTIONS = ['Show me around', 'What is OmniGrow?', 'Show me pricing', 'What features do you have?', 'How do I book a demo?'];

const FALLBACK: BotAnswer = {
  text: "I can only answer from what's on this website, and I don't have that one. Our team will gladly help: book a free demo or email us.",
  actions: [demo, email],
};

export function answer(question: string): BotAnswer {
  const q = ` ${question.toLowerCase().replace(/[?!.,]/g, ' ').replace(/\s+/g, ' ')} `;
  let best: Entry | null = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE) {
    let score = 0;
    for (const k of entry.keys) {
      // short keys (ai, x, sms…) must match a whole word, longer ones can match inside words
      const hit = k.length <= 4 ? new RegExp(`(^|[^a-z])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(q) : q.includes(k);
      if (hit) score += k.trim().split(' ').length + k.length / 20;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best) return best.answer;
  const words = q.trim().split(' ');
  if (GREETING_WORDS.some((g) => q.includes(` ${g} `)) && words.length <= 4) {
    return { text: 'Hello! What would you like to know about OmniGrow?' };
  }
  if (THANKS_WORDS.some((t) => words.some((w) => w === t || w.startsWith(t + 's') || (t.length > 4 && w.startsWith(t)))) && words.length <= 5) {
    return { text: "You're welcome! Anything else I can help with?", actions: [demo] };
  }
  return FALLBACK;
}
