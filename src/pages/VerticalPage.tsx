import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { Workflow, BellRing, Sparkles, Clock, ShieldCheck, TrendingUp, Target, Puzzle, Link2, MessageSquareText, Rocket, PencilRuler } from 'lucide-react';
import { useReveal } from '../hooks/useMotion';
import { DEMO_URL, SALES_EMAIL } from '../lib/links';
import EnquiryForm from '../components/EnquiryForm';
import { Arrow } from '../components/Header';
import '../site.css';

const d = (s: number) => ({ '--d': `${s}s` } as CSSProperties);

interface Reason {
  icon: ReactNode;
  title: string;
  text: string;
}

interface Step {
  title: string;
  text: string;
}

interface VerticalProps {
  slug: 'saas' | 'gtm' | 'paas';
  live: boolean;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  image: string;
  imageAlt: string;
  reasonsTitle?: string;
  reasons?: Reason[];
  chips?: string[];
  steps?: Step[];
  stepsTitle?: string;
  note?: ReactNode;
  secondary?: { label: string; href: string };
  cta: { title: string; text: string; button: string; href: string; external?: boolean };
}

const ENGINES = [
  { slug: 'saas', name: 'SaaS', live: true, line: 'CRM and business automation platform' },
  { slug: 'gtm', name: 'GTM Strategy', live: true, line: 'Go-to-market help, with a tool built for you' },
  { slug: 'paas', name: 'PaaS', live: false, line: 'For interior designers and architects' },
] as const;

function Pill({ children, href = DEMO_URL, dark = false, external = true }: { children: string; href?: string; dark?: boolean; external?: boolean }) {
  return (
    <a className={`og-pill og-pill--lg${dark ? ' og-pill--dark' : ''}`} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span>{children}</span>
      <span className="og-arrow"><Arrow size={17} /></span>
    </a>
  );
}

function VerticalPage(p: VerticalProps) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
    } else {
      window.scrollTo(0, 0);
    }
    document.title = `${p.title} ${p.accent} — OmniGrow`;
  }, [p.title, p.accent]);
  useReveal([p.slug]);

  return (
    <main className={`og og-vp og-vp--${p.slug}`}>
      {/* Hero */}
      <section className="og-vp-hero">
        <div className="og-wrap og-vp-hero-in">
          <div className="og-vp-hero-text">
            <a href="/#verticals" className="og-vp-back">← All growth engines</a>
            <div className="og-vp-tags">
              <span className="og-vp-eyebrow">{p.eyebrow}</span>
              {p.live ? <span className="og-live"><i />Live now</span> : <span className="og-badge">COMING SOON</span>}
            </div>
            <h1 className="og-vp-title">
              {p.title.split(' ').map((w, i) => (
                <span key={i} className="ch" style={{ animationDelay: `${0.05 + i * 0.08}s` }}>{w}&nbsp;</span>
              ))}
              <span className="ch og-shim-dark" style={{ animationDelay: '0.3s' }}>{p.accent}</span>
            </h1>
            <p className="og-vp-intro in" style={{ animationDelay: '.35s' }}>{p.intro}</p>
            <div className="og-vp-ctas in" style={{ animationDelay: '.5s' }}>
              <Pill href={p.cta.href} external={p.cta.external ?? true}>{p.cta.button}</Pill>
              {p.secondary && <a className="og-ghost" href={p.secondary.href}>{p.secondary.label}</a>}
            </div>
          </div>
          <div className="og-vp-hero-art">
            <div className="og-vp-art-glow" />
            <img src={p.image} alt={p.imageAlt} className="og-vp-art-img" />
            {!p.live && <span className="og-vp-soon-stamp">Coming soon</span>}
          </div>
        </div>
      </section>

      {/* Why OmniGrow */}
      {p.reasons && (
        <section className="og-vp-why">
          <div className="og-wrap">
            <div className="og-headrow">
              <div className="og-label og-label--bold rv-left"><i />Why OmniGrow</div>
              <h2 className="og-h2 og-vp-h2 rv">{p.reasonsTitle}</h2>
            </div>
            <div className={`og-vp-reasons${p.reasons.length === 4 ? ' og-vp-reasons--2' : ''}`}>
              {p.reasons.map((r, i) => (
                <article key={r.title} className="og-vp-reason rv" style={d(i * 0.08)}>
                  <span className="og-vp-reason-icon">{r.icon}</span>
                  <span className="og-vp-reason-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </article>
              ))}
            </div>
            {p.chips && (
              <div className="og-vp-chips rv">
                <span>What's inside:</span>
                <ul className="og-chips">{p.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Steps */}
      {p.steps && (
        <section className="og-vp-steps">
          <div className="og-wrap">
            <div className="og-headrow">
              <div className="og-label og-label--bold rv-left"><i />How it works</div>
              <h2 className="og-h2 og-vp-h2 rv">{p.stepsTitle}</h2>
            </div>
            <div className="og-grid">
              {p.steps.map((s, i) => (
                <div key={s.title} className={`og-step rv${i === p.steps!.length - 1 ? ' og-step--lime' : ''}`} style={d(i * 0.1)}>
                  <span className="display" style={{ fontSize: 14, color: i === p.steps!.length - 1 ? '#3d4a12' : 'var(--slate)' }}>Step {i + 1}</span>
                  <div>
                    <div className="display" style={{ fontSize: 24, marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 15, lineHeight: 1.6, color: '#4a4a4a' }}>{s.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.note}

      {/* CTA */}
      <section className="og-wrap og-vp-cta-wrap">
        <div className="og-vp-cta rv">
          <div>
            <h2>{p.cta.title}</h2>
            <p>{p.cta.text}</p>
          </div>
          <Pill href={p.cta.href} dark external={p.cta.external ?? true}>{p.cta.button}</Pill>
        </div>
      </section>

      {/* Other engines */}
      <section className="og-wrap og-vp-others">
        <div className="og-label og-label--bold rv-left" style={{ marginBottom: 24 }}><i />Our growth engines</div>
        <div className="og-vp-others-grid">
          {ENGINES.map((e, i) => (
            <a key={e.slug} href={`/${e.slug}`} className={`og-vp-other rv${e.slug === p.slug ? ' is-current' : ''}`} style={d(i * 0.08)} aria-current={e.slug === p.slug ? 'page' : undefined}>
              <span className={e.live ? 'og-vtag og-vtag--live' : 'og-vtag'}>{e.live && <i />}{e.live ? 'Live now' : 'Coming soon'}</span>
              <strong>{e.name}</strong>
              <span>{e.line}</span>
              <em>{e.slug === p.slug ? 'You are here' : 'Explore'} {e.slug !== p.slug && <Arrow size={15} />}</em>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ---------------- SaaS ---------------- */
export function SaasPage() {
  return (
    <VerticalPage
      slug="saas"
      live
      eyebrow="Growth engine 01"
      title="OmniGrow"
      accent="SaaS"
      intro="An intelligent CRM and business automation platform that helps growing businesses streamline their sales pipeline, automate follow-ups and get rid of repetitive busywork."
      image="/images/robot.jpg"
      imageAlt="Robot representing the OmniGrow AI assistant"
      reasonsTitle="Why growing businesses choose OmniGrow SaaS"
      reasons={[
        { icon: <Workflow />, title: 'A streamlined sales pipeline', text: 'Every enquiry, lead and deal in one clear pipeline, so your team always knows what to do next.' },
        { icon: <BellRing />, title: 'Follow-ups that happen on their own', text: 'Automated follow-ups and client messages go out on time, every time, without anyone chasing them.' },
        { icon: <Sparkles />, title: 'Repetitive work, automated', text: 'Routine administrative and operational tasks run automatically, so your people can focus on customers.' },
        { icon: <Clock />, title: 'Hours saved every week', text: 'Automating your pipeline, client communication and admin workflows gives your team hours back each week.' },
        { icon: <ShieldCheck />, title: 'No enquiry slips through the cracks', text: 'Every new enquiry is captured and followed up, so good prospects never go cold.' },
        { icon: <TrendingUp />, title: 'Scales with your organisation', text: 'As enquiry volumes and teams grow, OmniGrow scales with you and keeps operations running smoothly.' },
      ]}
      secondary={{ label: 'See SaaS pricing', href: '/#pricing' }}
      chips={['CRM', 'AI coaching', 'Sales automation', 'Analytics & reports', 'Workflows', 'Finance suite', 'Multi-channel marketing']}
      cta={{ title: 'See OmniGrow SaaS on your business', text: 'Book a quick 15-minute discovery call and we will show you how it fits your operations.', button: 'Book a 15-minute call', href: DEMO_URL }}
    />
  );
}

/* ---------------- GTM ---------------- */
export function GtmPage() {
  return (
    <VerticalPage
      slug="gtm"
      live
      eyebrow="Growth engine 02"
      title="GTM"
      accent="Strategy"
      intro="GTM (go-to-market) is how you take your product or service to the right customers. We help you get it right, and build a GTM tool made just for your business."
      image="/images/robot-hand.jpg"
      imageAlt="Robot hand reaching out"
      reasonsTitle="Why OmniGrow for your go-to-market"
      reasons={[
        { icon: <Puzzle />, title: 'Built for your business', text: 'No one-size-fits-all template. We build your GTM tool around how you sell and who you sell to.' },
        { icon: <Target />, title: 'Focused on the right customers', text: 'We help you get clear on who to reach and how, so your effort goes where it brings results.' },
        { icon: <Link2 />, title: 'Plan and system together', text: 'You get help with the plan and a tool to run it. It can also connect with OmniGrow SaaS, so new leads are followed up straight away.' },
        { icon: <MessageSquareText />, title: 'Plain language, clear next steps', text: 'No jargon. You always know what we are doing, why, and what comes next.' },
      ]}
      secondary={{ label: 'Send an enquiry', href: '#gtm-enquire' }}
      note={
        <section id="gtm-enquire" className="og-wrap og-vp-enq">
          <div className="og-vp-enq-in">
            <div className="og-vp-enq-side rv-left">
              <span className="og-vtag og-vtag--live"><i />Enquire</span>
              <h2>Shaped around your business.</h2>
              <p>Every GTM engagement is built around your business and requirements. Tell us what you need and our team will get back to you with next steps.</p>
            </div>
            <div className="rv" style={{ flex: '1.4 1 520px', minWidth: 0 }}>
              <EnquiryForm defaultInterest="GTM Strategy" title="Enquire about GTM Strategy" />
            </div>
          </div>
        </section>
      }
      stepsTitle="From first call to your own GTM tool"
      steps={[
        { title: 'Enquiry & discovery call', text: 'You share your requirements, and we talk through your business and goals.' },
        { title: 'Understand your market', text: 'We look at your customers, offer and how you sell today.' },
        { title: 'Build your GTM tool', text: 'We build a GTM tool made just for your business.' },
        { title: 'Launch and improve', text: 'You go to market, and we help you refine as you learn.' },
      ]}
      cta={{ title: 'Ready to take your business to market?', text: 'Book a discovery call, or send an enquiry above and our team will get back to you.', button: 'Book a discovery call', href: DEMO_URL }}
    />
  );
}

/* ---------------- PaaS ---------------- */
export function PaasPage() {
  return (
    <VerticalPage
      slug="paas"
      live={false}
      eyebrow="Growth engine 03"
      title="OmniGrow"
      accent="PaaS"
      intro="Platform as a Service built for interior designers and architects. It is coming soon, and we will share the details when it launches."
      image="/images/robot-bench.jpg"
      imageAlt="Robot reading on a bench"
      note={
        <section className="og-wrap og-vp-soon">
          <div className="og-vp-soon-in rv">
            <PencilRuler size={40} />
            <div>
              <h2>Made for interior designers and architects</h2>
              <p>We are building PaaS for design and architecture practices. Leave your email and we will let you know as soon as it is ready. In the meantime, OmniGrow SaaS is available today.</p>
              <div className="og-vp-ctas">
                <Pill href={`mailto:${SALES_EMAIL}?subject=Notify%20me%20about%20PaaS`} external={false}>Notify me</Pill>
                <a className="og-ghost" href="/saas">Explore SaaS</a>
              </div>
            </div>
            <Rocket size={40} className="og-vp-soon-rocket" />
          </div>
        </section>
      }
      cta={{ title: 'Be the first to know', text: 'Email us and we will tell you the moment PaaS launches.', button: 'Notify me', href: `mailto:${SALES_EMAIL}?subject=Notify%20me%20about%20PaaS`, external: false }}
    />
  );
}
