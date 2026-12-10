import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Section, PricingPlan } from '../lib/supabase';
import { useReveal, prefersReducedMotion } from '../hooks/useMotion';
import { DEMO_URL, SALES_EMAIL, SOCIAL } from '../lib/links';
import { Arrow } from '../components/Header';
import { SocialIcons } from '../components/Footer';
import EnquiryForm from '../components/EnquiryForm';
import { ShieldCheck, Users, Plug, Code2, Headphones, Compass } from 'lucide-react';
import '../site.css';

interface HomeProps {
  sections?: Record<string, Section>;
  pricingPlans?: PricingPlan[];
  settings?: Record<string, string>;
}

const d = (s: number) => ({ '--d': `${s}s` } as CSSProperties);

const SHOTS = [
  { src: '/images/robot.jpg', alt: 'Humanoid robot', depth: 18, style: { left: '5%', top: '14%', width: '20%', aspectRatio: '4/3', transform: 'rotateY(18deg) rotateX(4deg)' } },
  { src: '/images/ai.jpg', alt: 'AI assistant', depth: 30, style: { left: '23%', top: '4%', width: '18%', aspectRatio: '4/3', transform: 'rotateY(14deg)' } },
  { src: '/images/robot-bench.jpg', alt: 'Robot reading on a bench', depth: 10, style: { left: '33%', top: '32%', width: '30%', aspectRatio: '16/11', zIndex: 2 }, pos: 'center 55%' },
  { src: '/images/robot-hand.jpg', alt: 'Robot hand reaching out', depth: 26, style: { right: '20%', top: '8%', width: '19%', aspectRatio: '4/3', transform: 'rotateY(-16deg)' } },
  { src: '/images/analytics.jpg', alt: 'Analytics dashboard', depth: 22, style: { right: '4%', top: '20%', width: '17%', aspectRatio: '3/4', transform: 'rotateY(-22deg)' } },
  { src: '/images/dashboard.jpg', alt: 'Laptop with sales dashboard', depth: 34, style: { left: '12%', bottom: '6%', width: '17%', aspectRatio: '4/3', transform: 'rotateY(20deg) rotateX(-6deg)' } },
];

const TOOLKIT = [
  ['AI-powered business coaching', 'Personal strategies from AI that learns and adapts to your business.'],
  ['Smart lead generation', 'Automatic capture, qualification and nurturing that keeps your pipeline full.'],
  ['Intelligent sales automation', 'Follow-ups that run on their own, from first contact to closed deal.'],
  ['Performance analytics', 'Leads, conversions and revenue on one live dashboard.'],
  ['Workflow automation', 'Repetitive tasks become workflows that save hours every day.'],
  ['Multi-channel marketing', 'Email, SMS, social and web campaigns from one place.'],
];

const STEPS = [
  ['Business analysis', 'We review your setup and find key growth opportunities.'],
  ['Custom strategy', 'A personal roadmap for your goals and budget.'],
  ['Live demo', 'OmniGrow in action, for your industry.'],
  ['Q&A session', 'Ask anything. Honest answers to every question.'],
];

const SOCIAL_LIST = [
  { key: 'linkedin', name: 'LinkedIn', line: 'Business growth insights' },
  { key: 'instagram', name: 'Instagram', line: 'Quick tips & behind the scenes' },
  { key: 'x', name: 'X', line: 'Updates and news' },
  { key: 'youtube', name: 'YouTube', line: 'Product walkthroughs' },
] as const;

const MARQUEE = ['GTM strategy', 'CRM', 'AI coaching', 'Sales automation', 'Analytics', 'Workflows', 'Finance suite', 'Multi-channel marketing'];

// Hero photo: when the cursor rolls over it (or it is tapped) it flips to a different picture.
// The picture it gives up moves to another card, so every photo stays on screen and none repeats.
function SwapShot({ shot, photo, flip, index, onSwap }: { shot: (typeof SHOTS)[number]; photo: (typeof SHOTS)[number]; flip: number; index: number; onSwap: () => void }) {
  return (
    <div className="og-shot" data-depth={shot.depth} style={shot.style as CSSProperties} onMouseEnter={onSwap} onClick={onSwap}>
      <div className="og-shot-in" style={{ animationDelay: `${0.35 + index * 0.12}s, ${2 + index * 0.4}s` }}>
        <img key={photo.src + flip} src={photo.src} alt={photo.alt} className={flip ? 'og-swap' : undefined} style={{ objectPosition: photo.pos }} />
      </div>
    </div>
  );
}

function Pill({ children, href = DEMO_URL, size = '', dark = false }: { children: string; href?: string; size?: string; dark?: boolean }) {
  return (
    <a className={`og-pill ${size} ${dark ? 'og-pill--dark' : ''}`} href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <span className="og-arrow"><Arrow size={17} /></span>
    </a>
  );
}

export default function Home(_props: HomeProps) {
  useReveal();
  // arriving from another page with a #section link: scroll there once the page has rendered
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
    return () => window.clearTimeout(t);
  }, []);
  const stageRef = useRef<HTMLDivElement>(null);
  const saasRef = useRef<HTMLElement>(null);
  const [order, setOrder] = useState(() => SHOTS.map((_, i) => i));
  const [flips, setFlips] = useState(() => SHOTS.map(() => 0));
  const lastSwap = useRef(0);

  const swapPhoto = (i: number) => {
    const now = Date.now();
    if (now - lastSwap.current < 350) return; // avoid rapid flicker
    lastSwap.current = now;
    const j = (i + 1 + Math.floor(Math.random() * (SHOTS.length - 1))) % SHOTS.length;
    setOrder((o) => {
      const n = [...o];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
    setFlips((f) => f.map((v, k) => (k === i || k === j ? v + 1 : v)));
  };

  // Hero: photos drift with the mouse, each at its own depth
  const onStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stageRef.current.querySelectorAll<HTMLElement>('.og-shot').forEach((el) => {
      const depth = Number(el.dataset.depth || 0);
      el.style.translate = `${-x * depth}px ${-y * depth}px`;
    });
  };
  const onStageLeave = () => {
    stageRef.current?.querySelectorAll<HTMLElement>('.og-shot').forEach((el) => (el.style.translate = '0 0'));
  };

  // SaaS card: tilts toward the mouse with a soft lime glare
  const onSaasMove = (e: MouseEvent<HTMLElement>) => {
    const el = saasRef.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1400px) rotateY(${(x - 0.5) * 6}deg) rotateX(${(0.5 - y) * 6}deg)`;
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };
  const onSaasLeave = () => {
    if (saasRef.current) saasRef.current.style.transform = '';
  };

  return (
    <main className="og">
      {/* ---------- Hero ---------- */}
      <section id="top">
        <h1 className="og-title" aria-label="OmniGrow">
          {'OMNIGROW'.split('').map((c, i) => (
            <span key={i} aria-hidden="true" className={`ch${i >= 4 ? ' light' : ''}`} style={{ animationDelay: `${0.05 + i * 0.06}s` }}>
              {c}
            </span>
          ))}
        </h1>

        <div className="og-stage" ref={stageRef} onMouseMove={onStageMove} onMouseLeave={onStageLeave}>
          <div className="og-glow" style={{ left: '8%', top: '10%', width: '30%', height: '62%', background: 'linear-gradient(180deg,#c9d6ee,rgba(201,214,238,0))' }} />
          <div className="og-glow" style={{ right: '6%', top: '24%', width: '26%', height: '56%', background: 'linear-gradient(180deg,#e9f6b4,rgba(233,246,180,0))' }} />
          {SHOTS.map((s, i) => (
            <SwapShot key={s.src} index={i} shot={s} photo={SHOTS[order[i]]} flip={flips[i]} onSwap={() => swapPhoto(i)} />
          ))}
          <div className="og-herocard">
            <p>Maximize your business impact &amp; profitability, with human insight and AI efficiency.</p>
            <Pill>Book a demo</Pill>
          </div>
          <div className="og-scrollhint" aria-hidden="true" />
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="og-marquee" aria-hidden="true">
        <div className="og-marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      {/* ---------- Verticals ---------- */}
      <section id="verticals" className="og-sec">
        <div className="og-wrap">
          <div className="og-headrow">
            <div className="og-label og-label--bold rv-left"><i />Our growth engines</div>
            <h2 className="og-h2 rv">
              Three growth engines. <span style={{ color: 'var(--slate)' }}>SaaS and GTM Strategy are available now.</span>
            </h2>
          </div>

          <div className="og-verticals">
            <article className="og-saas rv" ref={saasRef} onMouseMove={onSaasMove} onMouseLeave={onSaasLeave}>
              <div className="og-glare" />
              <div style={{ flex: '1 1 360px', minWidth: 0, padding: 'clamp(28px,4vw,48px)', display: 'flex', flexDirection: 'column', gap: 22 }}>
                <span className="og-live"><i />Live now</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 'clamp(44px,5.4vw,76px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
                    OmniGrow <span className="og-shim">SaaS</span>
                  </h3>
                  <p style={{ margin: '16px 0 0', fontSize: 17, lineHeight: 1.6, color: '#cfcfcf', maxWidth: 460 }}>
                    Your complete growth platform. Capture leads, manage customers, automate follow-ups and see your numbers, all in one place, with AI doing the heavy lifting.
                  </p>
                </div>
                <ul className="og-chips">
                  {['CRM', 'AI coaching', 'Sales automation', 'Analytics & reports', 'Workflows', 'Finance suite', 'Multi-channel marketing'].map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', marginTop: 'auto' }}>
                  <Pill dark size="og-pill--lg">Book a demo</Pill>
                  <a href="/saas" style={{ color: 'var(--lime)', fontWeight: 700 }}>Why OmniGrow SaaS →</a>
                  <a href="#pricing" style={{ color: '#fff', fontWeight: 600 }}>Plans from ₹7,999/month</a>
                </div>
              </div>
              <div style={{ flex: '1 1 280px', minHeight: 340, position: 'relative', perspective: 1200 }}>
                <img src="/images/robot.jpg" alt="Robot representing the OmniGrow AI assistant" style={{ position: 'absolute', right: 28, top: 28, width: '78%', height: '62%', objectFit: 'cover', borderRadius: 14, transform: 'rotateY(-14deg) rotateX(4deg)', boxShadow: '0 30px 60px -20px rgba(0,0,0,.7)', animation: 'og-bob 6s ease-in-out infinite' }} />
                <img src="/images/analytics.jpg" alt="Analytics dashboard" style={{ position: 'absolute', left: '4%', bottom: 28, width: '62%', height: '42%', objectFit: 'cover', borderRadius: 12, border: '4px solid #141414', transform: 'rotateY(10deg)', boxShadow: '0 30px 60px -20px rgba(0,0,0,.7)', animation: 'og-bob 7s ease-in-out 1s infinite' }} />
              </div>
            </article>

            <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { n: '02', t: 'GTM Strategy', p: 'We help you go to market, and build a GTM tool made just for your business.', s: 'GTM%20Strategy', live: true },
                { n: '03', t: 'PaaS', p: 'Platform as a Service built for interior designers and architects. Details coming soon.', s: 'PaaS', live: false },
              ].map((v, i) => (
                <article key={v.t} className={`og-soon rv${v.live ? ' og-soon--live' : ''}`} style={d(0.15 + i * 0.12)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <span className="display og-soon-num">{v.n}</span>
                    {v.live ? <span className="og-live"><i />Live now</span> : <span className="og-badge">COMING SOON</span>}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 'clamp(30px,3vw,40px)', lineHeight: 1, letterSpacing: '-0.03em' }}>{v.t}</h3>
                  <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: '#4a4a4a' }}>{v.p}</p>
                  {v.live ? (
                    <div style={{ marginTop: 'auto', display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                      <a className="og-pill" href="#enquire"><span>Enquire about GTM</span><span className="og-arrow"><Arrow size={17} /></span></a>
                      <a href="/gtm" style={{ color: 'var(--lime)', fontWeight: 700, fontSize: 14.5 }}>Why OmniGrow for GTM →</a>
                    </div>
                  ) : (
                    <div style={{ marginTop: 'auto', display: 'flex', gap: 18, flexWrap: 'wrap' }}>
                      <a href="/paas" style={{ fontSize: 14.5, fontWeight: 700 }}>Learn more →</a>
                      <a href={`mailto:${SALES_EMAIL}?subject=Notify%20me%20about%20${v.s}`} style={{ fontSize: 14.5, fontWeight: 600 }}>Get notified</a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="og-sec og-about">
        <div className="og-wrap og-headrow" style={{ marginBottom: 0 }}>
          <div className="og-label og-label--bold rv-left">
            <i />What is OmniGrow?
          </div>
          <div style={{ flex: '3 1 640px', minWidth: 0 }}>
            <p className="og-about-big rv">
              OmniGrow is one platform to <span className="og-mark">find leads, close sales and grow profit.</span>
            </p>
            <p className="og-about-sub rv" style={d(0.12)}>
              Scalable coaching, new-age automation and intelligent sales systems, so business owners spend less time chasing and <strong>more time growing.</strong>
            </p>
          </div>
        </div>

        <div className="og-wrap">
          <div className="og-about-v">
            <div className="og-about-v-head rv">
              <h3>Three growth engines. <span>One goal: your growth.</span></h3>
              <p>OmniGrow runs on three growth engines. SaaS and GTM Strategy are available today, and PaaS is on the way.</p>
            </div>
            <div className="og-about-v-grid">
              {[
                { n: '01', name: 'SaaS', live: true, text: 'Our complete growth platform. CRM, AI coaching, sales automation, analytics, workflows, a finance suite and multi-channel marketing in one place.' },
                { n: '02', name: 'GTM Strategy', live: true, text: 'We help you with your go-to-market (GTM): how you reach the right customers and grow. We build a GTM tool made just for your business.' },
                { n: '03', name: 'PaaS', live: false, text: 'Platform as a Service built for interior designers and architects. Details coming soon.' },
              ].map((v, i) => (
                <a key={v.name} href={v.name === 'SaaS' ? '/saas' : v.name === 'PaaS' ? '/paas' : '/gtm'} className={`og-about-vcard rv${v.live ? ' is-live' : ''}`} style={d(0.1 + i * 0.1)}>
                  <span className="og-about-vtop">
                    <span className="og-about-vnum">{v.n}</span>
                    <span className={v.live ? 'og-vtag og-vtag--live' : 'og-vtag'}>
                      {v.live && <i />}
                      {v.live ? 'Live now' : 'Coming soon'}
                    </span>
                  </span>
                  <span className="og-about-vname">{v.name}</span>
                  <span className="og-about-vtext">{v.text}</span>
                  <span className="og-about-vgo">{v.live ? `Why OmniGrow for ${v.name === 'SaaS' ? 'SaaS' : 'GTM'}` : 'Learn more'} <Arrow size={16} /></span>
                </a>
              ))}
            </div>
            <div className="rv" style={{ ...d(0.2), marginTop: 40, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <Pill size="og-pill--lg">Book a demo</Pill>
              <a className="og-ghost" href="#toolkit">See what's inside</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Toolkit ---------- */}
      <section id="toolkit" className="og-toolkit">
        <div className="og-wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 20, fontSize: 14, lineHeight: 1.5 }}>
          <span className="rv-left" style={{ borderTop: '1px solid rgba(255,255,255,.45)', paddingTop: 12, minWidth: 240 }}>Everything your business<br />needs to thrive</span>
          <span className="rv" style={{ borderTop: '1px solid rgba(255,255,255,.45)', paddingTop: 12, maxWidth: 340, color: '#e6ebf2' }}>Six tools that work together, from the first enquiry to the final sale.</span>
        </div>
        <h2 className="og-giant rv-clip">
          The <span className="og-shim">Toolkit</span>
        </h2>
        <div className="og-wrap">
          <div style={{ borderTop: '1px solid rgba(255,255,255,.35)' }}>
            {TOOLKIT.map(([name, desc], i) => (
              <div key={name} className="og-row rv" style={d(i * 0.06)}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="name">{name}</span>
                <span className="desc">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Demo steps ---------- */}
      <section id="how" className="og-sec" style={{ paddingBottom: 110 }}>
        <div className="og-wrap">
          <div className="og-headrow">
            <div className="og-label og-label--bold rv-left"><i />Your free demo</div>
            <h2 className="og-h2 rv">See it working on your business, in four steps.</h2>
          </div>
          <div className="og-grid">
            {STEPS.map(([t, p], i) => (
              <div key={t} className={`og-step rv${i === 3 ? ' og-step--lime' : ''}`} style={d(i * 0.1)}>
                <span className="display" style={{ fontSize: 14, color: i === 3 ? '#3d4a12' : 'var(--slate)' }}>Step {i + 1}</span>
                <div>
                  <div className="display" style={{ fontSize: 24, marginBottom: 8 }}>{t}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.6, color: i === 3 ? '#2b2b2b' : '#4a4a4a' }}>{p}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Enterprise ---------- */}
      <section id="enterprise" className="og-ent">
        <div className="og-wrap">
          <div className="og-headrow">
            <div className="og-label og-label--bold og-label--light rv-left"><i />For larger organisations</div>
            <div style={{ flex: '3 1 640px', minWidth: 0 }}>
              <h2 className="og-h2 og-ent-h2 rv">Built to work the way your organisation works.</h2>
              <p className="og-ent-intro rv" style={d(0.1)}>For established businesses with bigger teams and more complex needs, OmniGrow is set up around your processes, systems and people.</p>
            </div>
          </div>
          <div className="og-ent-grid">
            {[
              { icon: <Headphones />, t: 'Dedicated account manager', p: 'One point of contact who knows your business and owns your success with OmniGrow.' },
              { icon: <Plug />, t: 'Custom integrations & API access', p: 'Connect OmniGrow with the tools and systems your teams already use.' },
              { icon: <Code2 />, t: 'Custom development & white-label', p: 'Features built for your workflows, under your own brand if you need it.' },
              { icon: <Users />, t: 'Unlimited users', p: 'Bring every team and branch onto one platform as you grow.' },
              { icon: <ShieldCheck />, t: 'Priority support', p: 'Faster responses from a team that understands your setup.' },
              { icon: <Compass />, t: 'GTM Strategy, tailored', p: 'Go-to-market support and a GTM tool built around your business.' },
            ].map((x, i) => (
              <div key={x.t} className="og-ent-card rv" style={d(i * 0.07)}>
                <span className="og-ent-icon">{x.icon}</span>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </div>
            ))}
          </div>
          <div className="rv" style={{ marginTop: 44, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a className="og-pill og-pill--lg og-pill--dark" href="#enquire"><span>Talk to our team</span><span className="og-arrow"><Arrow size={17} /></span></a>
          </div>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" style={{ padding: '120px 0 130px' }}>
        <div className="og-wrap">
          <div className="og-headrow">
            <div className="og-label og-label--bold rv-left"><i />SaaS pricing</div>
            <h2 className="og-h2 og-vp-h2 rv">Clear plans for OmniGrow SaaS.</h2>
          </div>
          <div className="og-plans">
            <div className="og-plan rv">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ margin: 0, fontSize: 24 }}>Basic</h3>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>Startups &amp; small teams</span>
              </div>
              <div className="og-price">₹7,999<span style={{ fontSize: 16, color: 'var(--muted)' }}>/month</span></div>
              <ul><li>Essential automation tools</li><li>Basic analytics</li><li>Email support</li><li>Up to 5 users</li></ul>
              <a className="og-btn-line" href={DEMO_URL} target="_blank" rel="noopener noreferrer">Select Basic</a>
            </div>
            <div className="og-plan og-plan--dark rv" style={d(0.12)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ margin: 0, fontSize: 24 }}>Advance</h3>
                <span style={{ fontSize: 12, fontWeight: 600, background: 'var(--lime)', color: 'var(--ink)', padding: '5px 10px', borderRadius: 999 }}>Recommended</span>
              </div>
              <div className="og-price">₹11,999<span style={{ fontSize: 16, color: '#b5b5b5' }}>/month</span></div>
              <ul><li>Advanced automation suite</li><li>Advanced analytics &amp; reporting</li><li>Custom integrations &amp; API access</li><li>Priority support</li><li>Up to 20 users</li></ul>
              <a className="og-btn-lime" href={DEMO_URL} target="_blank" rel="noopener noreferrer">Select Advance</a>
            </div>
            <div className="og-plan rv" style={d(0.24)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ margin: 0, fontSize: 24 }}>Enterprise</h3>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>Larger organisations</span>
              </div>
              <div className="og-price" style={{ fontSize: 40 }}>Custom pricing</div>
              <ul><li>Everything in Advance</li><li>Unlimited users</li><li>Dedicated account manager</li><li>Custom development &amp; white-label</li></ul>
              <a className="og-btn-line" href="#enquire">Enquire</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Socials ---------- */}
      <section id="follow" className="og-follow">
        <div className="og-wrap">
          <div className="og-follow-head rv">
            <h2>Follow the <span className="og-mark-static">growth.</span></h2>
            <p>Tips, product walkthroughs and real stories from OmniGrow, wherever you scroll.</p>
          </div>
          <div className="og-stiles">
            {SOCIAL_LIST.map((sItem, i) => (
              <a key={sItem.key} className={`og-stile og-stile--${sItem.key} rv`} style={d(i * 0.08)} href={SOCIAL[sItem.key]} target="_blank" rel="noopener noreferrer">
                <span className="og-stile-icon">{SocialIcons[sItem.key]}</span>
                <span className="og-stile-text">
                  <strong>{sItem.name}</strong>
                  <span>{sItem.line}</span>
                </span>
                <span className="og-stile-go"><Arrow size={20} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Enquiry ---------- */}
      <section id="enquire" className="og-enq-sec">
        <div className="og-wrap og-enq-wrap">
          <div className="og-enq-side rv-left">
            <div className="og-label og-label--bold" style={{ marginBottom: 26 }}><i />Enquire</div>
            <h2>Tell us about your business.</h2>
            <p>Share a few details and our team will get back to you with next steps. For GTM Strategy and Enterprise, we shape everything around your requirements.</p>
            <ul>
              <li>Response from our team, not a bot</li>
              <li>Proposal tailored to your requirements</li>
              <li>No obligation</li>
            </ul>
            <a href={`mailto:${SALES_EMAIL}`} className="og-enq-mail">Or email {SALES_EMAIL}</a>
          </div>
          <div className="rv" style={{ flex: '1.4 1 520px', minWidth: 0 }}>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section id="contact" style={{ padding: '120px 0 80px', textAlign: 'center' }}>
        <div className="og-wrap">
          <div className="rv" style={{ marginBottom: 40 }}>
            <span className="og-emblem og-emblem--big">
              <img src="/omnigrow.png" alt="OmniGrow — Success Simplified" />
            </span>
          </div>
          <h2 className="og-close">
            <span className="w rv-clip">Let's&nbsp;</span>
            <span className="w rv-clip og-grad" style={d(0.15)}>grow.</span>
          </h2>
          <p className="rv" style={{ margin: '26px auto 0', fontSize: 18, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: 520 }}>
            Book a demo, or send an enquiry, and our team will show you how OmniGrow can support your organisation.
          </p>
          <div className="rv" style={{ ...d(0.1), display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginTop: 34 }}>
            <Pill size="og-pill--lg">Book a demo</Pill>
            <a className="og-ghost" href="#enquire">Send an enquiry</a>
          </div>
        </div>
      </section>
    </main>
  );
}
