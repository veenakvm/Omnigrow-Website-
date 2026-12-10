import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NavigationItem } from '../lib/supabase';
import { useScroll } from '../hooks/useMotion';
import { DEMO_URL } from '../lib/links';
import '../site.css';

interface HeaderProps {
  navItems?: NavigationItem[];
}

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#toolkit', label: 'Features' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#enquire', label: 'Contact' },
];

export const VERTICALS = [
  { name: 'SaaS', live: true, desc: 'Our complete growth platform: leads, CRM, AI and automation.', href: '/saas' },
  { name: 'GTM Strategy', live: true, desc: 'GTM help, with a GTM tool built for your business.', href: '/gtm' },
  { name: 'PaaS', live: false, desc: 'Platform as a Service for interior designers and architects.', href: '/paas' },
];

export default function Header(_props: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [vOpen, setVOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLDivElement>(null);

  useScroll((progress, y) => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    setScrolled(y > 40);
  });

  // close the verticals menu when clicking elsewhere or pressing Escape
  useEffect(() => {
    if (!vOpen) return;
    const onDown = (e: MouseEvent) => {
      if (vRef.current && !vRef.current.contains(e.target as Node)) setVOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setVOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [vOpen]);

  const closeAll = () => {
    setVOpen(false);
    setOpen(false);
  };

  return (
    <>
      <div ref={barRef} className="og-progress" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      <div className="og-vbar og" role="navigation" aria-label="Our growth engines">
        <div className="og-wrap og-vbar-in">
          <span className="og-vbar-label">Our growth engines</span>
          {VERTICALS.map((v) => (
            <a key={v.name} href={v.href} className={`og-vbar-item${v.live ? ' is-live' : ''}`}>
              {v.live && <i />}
              <strong>{v.name}</strong>
              <span>{v.live ? 'Live now' : 'Coming soon'}</span>
            </a>
          ))}
        </div>
      </div>
      <header className={`og-header og${scrolled ? ' is-scrolled' : ''}`}>
        <div className="og-wrap og-header-in">
          <a href="/" className="og-emblem og-emblem--header" aria-label="OmniGrow home">
            <img src="/omnigrow.png" alt="OmniGrow — Success Simplified" />
          </a>
          <button className="og-burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
          <nav className={`og-nav${open ? ' is-open' : ''}`}>
            <div className="og-vmenu" ref={vRef} onMouseEnter={() => setVOpen(true)} onMouseLeave={() => setVOpen(false)}>
              <button className="og-vbtn" aria-expanded={vOpen} aria-haspopup="true" onClick={() => setVOpen(!vOpen)}>
                Growth Engines <ChevronDown size={18} className="og-chev" />
              </button>
              <div className={`og-vpanel${vOpen ? ' is-open' : ''}`} role="menu">
                <div className="og-vpanel-in">
                  {VERTICALS.map((v, i) => (
                    <a key={v.name} href={v.href} role="menuitem" className={`og-vitem${v.live ? ' is-live' : ''}`} style={{ animationDelay: `${i * 0.06}s` }} onClick={closeAll}>
                      <span className="og-vitem-top">
                        <span className="og-vname">{v.name}</span>
                        <span className={v.live ? 'og-vtag og-vtag--live' : 'og-vtag'}>
                          {v.live && <i />}
                          {v.live ? 'Live now' : 'Coming soon'}
                        </span>
                      </span>
                      <span className="og-vdesc">{v.desc}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={closeAll}>
                {l.label}
              </a>
            ))}
            <a className="og-pill og-pill--nav" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
              <span>Book a demo</span>
              <span className="og-arrow">
                <Arrow size={18} />
              </span>
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
