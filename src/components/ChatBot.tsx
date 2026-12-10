import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, Send } from 'lucide-react';
import { answer, SUGGESTIONS, WELCOME, type BotAnswer, type BotAction } from './chatKnowledge';
import '../site.css';

interface Msg extends BotAnswer {
  from: 'bot' | 'user';
}

const AVATAR = '/images/robot.jpg';

/** Smooth-scrolls to a section on the home page and briefly highlights it. */
function goTo(href: string) {
  const id = href.replace(/^\/?#/, '');
  const el = document.getElementById(id);
  if (!el) {
    window.location.href = `/#${id}`;
    return;
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('og-spot');
  void el.offsetWidth; // restart the highlight animation
  el.classList.add('og-spot');
  window.setTimeout(() => el.classList.remove('og-spot'), 2600);
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([{ ...WELCOME, from: 'bot' }]);
  const [teaser, setTeaser] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // A friendly nudge a few seconds after someone arrives
  useEffect(() => {
    const t = window.setTimeout(() => setTeaser(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  useEffect(() => {
    if (open) {
      setTeaser(false);
      window.setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [open]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: 'user', text: q }]);
    setInput('');
    setTyping(true);
    const reply = answer(q);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { ...reply, from: 'bot' }]);
    }, 550 + Math.min(reply.text.length * 4, 900));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const onAction = (a: BotAction) => {
    if (a.external) {
      window.open(a.href, a.href.startsWith('mailto:') ? '_self' : '_blank', 'noopener');
      return;
    }
    if (a.href.includes('#') && (a.href.startsWith('#') || a.href.startsWith('/#'))) {
      goTo(a.href);
      if (window.innerWidth < 640) setOpen(false); // let phone users see the section
      return;
    }
    window.location.href = a.href;
  };

  const showSuggestions = msgs.length === 1 && !typing;

  return (
    <div className="og-bot">
      {teaser && !open && (
        <button className="og-bot-teaser" onClick={() => setOpen(true)}>
          <span>Hi! I'm OmniGrow's AI assistant. Need help finding something?</span>
          <span className="og-bot-teaser-x" role="button" aria-label="Dismiss" onClick={(e) => { e.stopPropagation(); setTeaser(false); }}>×</span>
        </button>
      )}

      {open && (
        <section className="og-bot-panel" role="dialog" aria-label="OmniGrow AI Assistant">
          <header className="og-bot-head">
            <img src={AVATAR} alt="" className="og-bot-avatar" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="og-bot-name">OmniGrow Assistant <span className="og-ai-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>AI</span></div>
              <div className="og-bot-status"><i />Online · answers from this website</div>
            </div>
            <button className="og-bot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </header>

          <div className="og-bot-body" ref={bodyRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`og-msg og-msg--${m.from}`}>
                {m.from === 'bot' && <img src={AVATAR} alt="" className="og-msg-avatar" />}
                <div>
                  <div className="og-bubble">{m.text}</div>
                  {m.actions && m.actions.length > 0 && (
                    <div className="og-acts">
                      {m.actions.map((a) => (
                        <button key={a.label + a.href} className={`og-act${a.external && !a.href.startsWith('mailto:') ? ' og-act--main' : ''}`} onClick={() => onAction(a)}>
                          {a.label} {a.external ? '↗' : '→'}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="og-msg og-msg--bot">
                <img src={AVATAR} alt="" className="og-msg-avatar" />
                <div className="og-bubble og-typing" aria-label="Assistant is typing"><i /><i /><i /></div>
              </div>
            )}
            {showSuggestions && (
              <div className="og-sugs">
                {SUGGESTIONS.map((s) => (
                  <button key={s} className="og-sug" onClick={() => ask(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>

          <form className="og-bot-input" onSubmit={onSubmit}>
            <label htmlFor="og-bot-q" className="og-sr">Type your question</label>
            <input id="og-bot-q" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about pricing, features, demo…" autoComplete="off" />
            <button type="submit" aria-label="Send" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      <div className="og-bot-dock">
      {!open && (
        <button className="og-bot-label" onClick={() => setOpen(true)} tabIndex={-1} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>AI Assistant
        </button>
      )}
      <button className={`og-bot-fab${open ? ' is-open' : ''}`} onClick={() => setOpen(!open)} aria-label={open ? 'Close chat' : 'Chat with the OmniGrow AI Assistant'} aria-expanded={open}>
        {open ? <X size={26} /> : <img src={AVATAR} alt="" />}
        {!open && <span className="og-bot-ring" aria-hidden="true" />}
        {!open && <span className="og-bot-tag" aria-hidden="true">AI</span>}
      </button>
      </div>
    </div>
  );
}
