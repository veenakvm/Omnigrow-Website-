import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SALES_EMAIL } from '../lib/links';
import '../site.css';

const SIZES = ['1–10 employees', '11–50 employees', '51–200 employees', '201–1,000 employees', '1,000+ employees'];
const INTERESTS = ['GTM Strategy', 'SaaS (Enterprise plan)', 'SaaS (Basic / Advance)', 'PaaS (coming soon)', 'Not sure yet'];

interface Props {
  defaultInterest?: string;
  title?: string;
  intro?: string;
}

const empty = { full_name: '', email: '', phone: '', business_name: '', size: '', interest: '', message: '' };

/** Enquiry form. Saves to the existing Supabase `consultation_bookings` table (status: pending). */
export default function EnquiryForm({ defaultInterest = '', title = 'Send us an enquiry', intro }: Props) {
  const [form, setForm] = useState({ ...empty, interest: defaultInterest });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const { error } = await supabase.from('consultation_bookings').insert([
        {
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          business_name: form.business_name.trim(),
          business_type: `Enquiry: ${form.interest || 'Not specified'} | Size: ${form.size || 'Not specified'}`,
          message: form.message.trim(),
          status: 'pending',
        },
      ]);
      if (error) throw error;
      setState('sent');
      setForm({ ...empty, interest: defaultInterest });
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div className="og-enq og-enq--done" role="status">
        <CheckCircle2 size={48} />
        <h3>Thank you. Your enquiry has been received.</h3>
        <p>Our team will review your requirements and get back to you shortly.</p>
        <button type="button" className="og-btn-line" onClick={() => setState('idle')}>Send another enquiry</button>
      </div>
    );
  }

  const mailBody = encodeURIComponent(
    `Name: ${form.full_name}\nCompany: ${form.business_name}\nPhone: ${form.phone}\nInterested in: ${form.interest}\nCompany size: ${form.size}\n\n${form.message}`
  );

  return (
    <form className="og-enq" onSubmit={submit}>
      <div className="og-enq-head">
        <h3>{title}</h3>
        {intro && <p>{intro}</p>}
      </div>
      <div className="og-enq-grid">
        <label>
          <span>Full name *</span>
          <input required value={form.full_name} onChange={set('full_name')} autoComplete="name" />
        </label>
        <label>
          <span>Work email *</span>
          <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        </label>
        <label>
          <span>Company *</span>
          <input required value={form.business_name} onChange={set('business_name')} autoComplete="organization" />
        </label>
        <label>
          <span>Phone</span>
          <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
        </label>
        <label>
          <span>Interested in *</span>
          <select required value={form.interest} onChange={set('interest')}>
            <option value="" disabled>Select one</option>
            {INTERESTS.map((i) => <option key={i}>{i}</option>)}
          </select>
        </label>
        <label>
          <span>Company size</span>
          <select value={form.size} onChange={set('size')}>
            <option value="">Select one</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="og-enq-wide">
          <span>Tell us about your business and requirements</span>
          <textarea rows={4} value={form.message} onChange={set('message')} placeholder="What you sell, who you sell to, and what you would like help with" />
        </label>
      </div>
      {state === 'error' && (
        <p className="og-enq-error" role="alert">
          Sorry, we could not send your enquiry just now. Please{' '}
          <a href={`mailto:${SALES_EMAIL}?subject=${encodeURIComponent(`Enquiry: ${form.interest || 'OmniGrow'}`)}&body=${mailBody}`}>email it to us instead</a>.
        </p>
      )}
      <div className="og-enq-foot">
        <button type="submit" className="og-pill og-pill--lg" disabled={state === 'sending'}>
          <span>{state === 'sending' ? 'Sending…' : 'Submit enquiry'}</span>
          <span className="og-arrow">→</span>
        </button>
        <small>We respond to every enquiry. Your details are used only to reply to you.</small>
      </div>
    </form>
  );
}
