import { NavigationItem } from '../lib/supabase';
import { DEMO_URL, SALES_EMAIL } from '../lib/links';
import '../site.css';

interface FooterProps {
  settings?: Record<string, string>;
  navItems?: Record<string, NavigationItem[]>;
}

export const SocialIcons = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" /></svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5z" /></svg>
  ),
};

export default function Footer({ settings = {} }: FooterProps) {
  const email = settings.contact_email || SALES_EMAIL;
  return (
    <footer className="og og-footer">
      <div className="og-wrap og-footer-top">
        <div className="og-footer-brand">
          <span className="og-emblem og-emblem--footer">
            <img src="/omnigrow.png" alt="OmniGrow — Success Simplified" />
          </span>
          <p>Coaching, automation and intelligent sales systems for business owners.</p>
          <a className="og-footer-mail" href={`mailto:${email}`}>{email}</a>
        </div>

        <div className="og-footer-cols">
          <div>
            <span className="og-footer-h">Explore</span>
            <a href="/#verticals">Growth engines</a>
            <a href="/#toolkit">Features</a>
            <a href="/#pricing">Pricing</a>
            <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">Book a free demo</a>
          </div>
          <div>
            <span className="og-footer-h">Legal</span>
            <a href="/page/terms-and-conditions">Terms &amp; Conditions</a>
            <a href="/page/refund-policy">Refund Policy</a>
            <a href="/page/privacy-policy">Privacy Policy</a>
          </div>
        </div>
      </div>
      <div className="og-wrap og-footer-bottom">
        <span>© {new Date().getFullYear()} OmniGrow. All rights reserved.</span>
        <span>Success, simplified.</span>
      </div>
    </footer>
  );
}
