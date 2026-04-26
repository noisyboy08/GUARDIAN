import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import Footer from '../../components/Footer';

function useTyping(text: string, speed = 18, active = false) {
  const [d, setD] = useState('');
  useEffect(() => {
    if (!active) { setD(''); return; }
    let i = 0; setD('');
    const id = setInterval(() => { setD(text.slice(0, i + 1)); i++; if (i >= text.length) clearInterval(id); }, speed);
    return () => clearInterval(id);
  }, [text, active, speed]);
  return d;
}

const RESPONSES: Record<string, string> = {
  default: 'INTEL.AI processing... Parsing threat landscape. Cross-referencing known rug patterns. Compiling briefing.',
  rug: 'RUG PROBABILITY: 87.4%\n\nKey indicators:\n— Mint authority active (CRITICAL)\n— Top 3 wallets hold 91% supply\n— LP unlocked in 12h\n— Dev wallet drained 3x in past 48h\n\nRECOMMENDATION: EXIT POSITION IMMEDIATELY.',
  safe: 'CONTRACT STATUS: NOMINAL\n\nAll 47 vectors passed:\n— Ownership renounced ✓\n— LP locked 1 year ✓\n— Top 10 wallets < 22% supply ✓\n— Honeypot simulation: no trap ✓\n\nRISK LEVEL: LOW. Proceed with caution.',
  explain: 'MINT AUTHORITY EXPLAINED:\n\nWhen a token has active mint authority, the developer retains the ability to generate new tokens at any time. This means they can inflate supply infinitely — crashing token price and liquidating holder value.\n\nGuardian checks this as VECTOR V-001. Any detection = CRITICAL flag.',
};

const CHIPS = ['Is this a rug?', 'Explain mint authority', 'Is this contract safe?'];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={vis ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.35, delay }}>
      {children}
    </motion.div>
  );
}

type Msg = { from: 'user' | 'ai'; text: string };

export default function FeatureAI() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'ai', text: 'INTEL.AI online. Threat landscape loaded. What do you need to know?' }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [pending, setPending] = useState('');
  const typed = useTyping(pending, 14, typing);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typed]);

  useEffect(() => {
    if (typing && typed === pending && pending.length > 0) {
      setMsgs(m => [...m, { from: 'ai', text: pending }]);
      setTyping(false);
      setPending('');
    }
  }, [typed, typing, pending]);

  const send = (text: string) => {
    if (!text.trim() || typing) return;
    setMsgs(m => [...m, { from: 'user', text }]);
    setInput('');
    const lower = text.toLowerCase();
    const r = lower.includes('rug') ? RESPONSES.rug : lower.includes('safe') ? RESPONSES.safe : lower.includes('mint') || lower.includes('explain') ? RESPONSES.explain : RESPONSES.default;
    setTimeout(() => { setPending(r); setTyping(true); }, 600);
  };

  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>03 — AI THREAT BRIEFING</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#4488ff' }}>INTEL.AI // CAPABILITY 03</div>
          <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(56px, 9vw, 120px)', letterSpacing: '-0.03em' }}>
            AI<br /><span className="text-white">THREAT</span><br /><span style={{ color: '#4488ff' }}>BRIEFING</span>
          </h1>
          <p className="font-mono text-[14px] leading-[1.9] max-w-[540px] mb-16" style={{ color: '#888888' }}>
            Ask anything about a contract, a pattern, or a threat vector. INTEL.AI synthesizes live scan data into plain English briefings — no jargon, no ambiguity.
          </p>
        </FadeUp>

        {/* Chat interface */}
        <FadeUp delay={0.1}>
          <div style={{ border: '1px solid #1a1a1a' }}>
            {/* Title bar */}
            <div className="flex items-center justify-between px-6 py-3" style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}>
              <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#888888' }}>
                <span className="w-2 h-2 status-blink" style={{ background: '#4488ff' }}></span>
                INTEL.AI — THREAT_COMPANION v3.0
              </div>
              <span className="font-mono text-[10px]" style={{ color: '#4488ff' }}>ONLINE</span>
            </div>

            {/* Messages */}
            <div className="overflow-y-auto px-6 py-8 flex flex-col gap-6" style={{ minHeight: '360px', maxHeight: '480px' }}>
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div style={{
                    maxWidth: '78%',
                    border: `1px solid ${m.from === 'user' ? '#2a2a2a' : '#1a1a1a'}`,
                    background: m.from === 'user' ? '#141414' : '#0d0d0d',
                    padding: '14px 18px',
                  }}>
                    {m.from === 'ai' && <div className="font-mono text-[9px] mb-2" style={{ color: '#4488ff' }}>INTEL.AI</div>}
                    <pre className="font-mono text-[12px] leading-[1.8] whitespace-pre-wrap" style={{ color: m.from === 'user' ? '#cccccc' : '#888888' }}>{m.text}</pre>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div style={{ maxWidth: '78%', border: '1px solid #1a1a1a', background: '#0d0d0d', padding: '14px 18px' }}>
                    <div className="font-mono text-[9px] mb-2" style={{ color: '#4488ff' }}>INTEL.AI</div>
                    <pre className="font-mono text-[12px] leading-[1.8] whitespace-pre-wrap" style={{ color: '#888888' }}>{typed}<span className="cursor-blink">|</span></pre>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Chips */}
            <div className="px-6 py-4 flex flex-wrap gap-2" style={{ borderTop: '1px solid #1a1a1a' }}>
              {CHIPS.map((c, i) => (
                <button key={i} onClick={() => send(c)}
                  className="font-mono text-[10px] px-4 py-2 transition-colors"
                  style={{ border: '1px solid #222222', color: '#666666' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#4488ff'; (e.currentTarget as HTMLElement).style.color = '#4488ff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#222222'; (e.currentTarget as HTMLElement).style.color = '#666666'; }}>
                  {c}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center" style={{ borderTop: '1px solid #1a1a1a' }}>
              <input
                type="text" value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') send(input); }}
                placeholder=">_ ASK INTEL.AI..."
                className="flex-1 px-6 py-5 bg-transparent font-mono text-[13px] text-white placeholder-[#333333] focus:outline-none"
                style={{ caretColor: '#4488ff' }}
              />
              <button onClick={() => send(input)}
                className="px-6 h-full flex items-center font-mono text-[11px] transition-colors"
                style={{ borderLeft: '1px solid #1a1a1a', color: '#444444', minHeight: '56px' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.background = '#141414'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#444444'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="mt-16 flex gap-4">
            <Link to="/ai" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em] flex items-center gap-2" style={{ border: '1px solid #ffffff' }}>
              FULL AI COMPANION <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
      <Footer />
    </div>
  );
}
