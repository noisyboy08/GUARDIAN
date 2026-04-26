import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import Footer from '../components/Footer';

// ── Types & data ──────────────────────────────────────────────────────────────

type Message = { id: number; role: 'sys' | 'ai' | 'user'; text: string };

const INITIAL_MESSAGES: Message[] = [
  { id: 1, role: 'sys', text: '[SYS] GUARDIAN_AI ONLINE. WALLET_7xKX...m3nP ANALYZED. 4 POSITIONS DETECTED. 1 CRITICAL THREAT IDENTIFIED. AWAITING OPERATOR INPUT.' },
  { id: 2, role: 'ai',  text: 'GUARDIAN // I have completed an initial assessment of your wallet. Your $FAKECOIN position (score: 23) is critically exposed. Mint authority is active and the developer wallet moved 2M tokens 6 hours ago. I recommend immediate position exit. What would you like to know?' },
];

const SUGGESTIONS = [
  { label: 'SCAN_HOLDINGS',  text: 'Scan all my holdings' },
  { label: 'EXPLAIN_RISK',   text: 'Explain the risk vectors' },
  { label: 'SHOULD_I_EXIT?', text: 'Should I exit?' },
  { label: 'MARKET_STATUS',  text: 'What is the market status?' },
];

const AI_RESPONSES: { match: string[]; reply: string }[] = [
  {
    match: ['scan', 'holding', 'portfolio', 'position'],
    reply: `GUARDIAN // Portfolio scan complete.\n\n  SOL       95/100  [SAFE]    — No threats detected.\n  $BONK     78/100  [STABLE]  — Whale wallet accumulated 4.2M tokens.\n  $TOKEN1   61/100  [CAUTION] — Liquidity depth declined 18% overnight.\n  $FAKECOIN 23/100  [CRITICAL]— EXIT RECOMMENDED IMMEDIATELY.\n\nTotal exposure to critical risk: 2.8% of portfolio value.`,
  },
  {
    match: ['risk', 'explain', 'vector', 'why', 'threat'],
    reply: `GUARDIAN // Risk is computed across 47 vectors. Critical vectors for your wallet:\n\n  (1) MINT_AUTH_ACTIVE — Developer can print unlimited tokens.\n  (2) LIQ_LOCK_EXPIRY — 47 hours until LP can be removed.\n  (3) HOLDER_CONCENTRATION — 3 wallets own 89% of supply.\n\nAny coordinated sell from top wallets triggers a cascade dump. Historical pattern match: 94.7% probability of extraction event within 72 hours.`,
  },
  {
    match: ['exit', 'sell', 'should', 'leave'],
    reply: `GUARDIAN // RECOMMENDATION: EXIT $FAKECOIN IMMEDIATELY.\n\nPROBABILITY OF EXTRACTION EVENT: 94.7%\nEXPECTED LOSS ON INACTION: ~$120 (full position)\nEXPECTED COST OF EXIT: ~$0.80 in slippage + fees\n\nThe math is unambiguous. Navigate to Scanner and execute EXIT_POSITION command. Do not wait for a "dip recovery" — the mint authority active signal is a disqualifying threat.`,
  },
  {
    match: ['market', 'status', 'sol', 'solana', 'chain'],
    reply: `GUARDIAN // Solana network status: NOMINAL.\n\nNo systemic liquidity events detected in last 6 hours. 3 new rug pulls confirmed via Threat.Net community in last hour. $BONK -2.1% over 24H — organic movement, no whale sell signatures detected.\n\nOverall on-chain threat level: ELEVATED\nReason: End-of-month developer unlock schedules active across multiple tokens.`,
  },
  {
    match: ['bags', 'earn', 'reward'],
    reply: `GUARDIAN // $BAGS are earned via Threat.Net community contributions:\n\n  • Submit a verified threat report → up to 5,000 $BAGS\n  • Verify another operator\'s report → 50 $BAGS\n  • Achieve Elite Operator status → 2x multiplier\n\nYour current balance: 2,400 $BAGS. You are 600 away from Analyst Tier II which unlocks unlimited scanning and real-time wallet monitoring.`,
  },
];

function getAIReply(input: string): string {
  const lower = input.toLowerCase();
  const match = AI_RESPONSES.find(r => r.match.some(kw => lower.includes(kw)));
  return match?.reply ?? `GUARDIAN // Query acknowledged. Analyzing against live threat database...\n\nBased on current on-chain signals and your wallet composition: all positions except $FAKECOIN appear nominal. Recommend continued monitoring on $TOKEN1 due to whale accumulation pattern detected 12 hours ago. Is there a specific token or vector you'd like me to focus on?`;
}

// ── Typewriter ────────────────────────────────────────────────────────────────

function useTypewriter(text: string, speed = 18) {
  const [out, setOut] = useState('');
  useEffect(() => {
    setOut('');
    let i = 0;
    const id = setInterval(() => { setOut(text.slice(0, i + 1)); i++; if (i >= text.length) clearInterval(id); }, speed);
    return () => clearInterval(id);
  }, [text]);
  return out;
}

function AIMessage({ text, isLast }: { text: string; isLast: boolean }) {
  const typed = useTypewriter(text);
  return (
    <pre className="font-mono text-[12px] leading-[1.8] whitespace-pre-wrap" style={{ color: '#888888' }}>
      {isLast ? typed : text}
      {isLast && <span className="cursor-blink">|</span>}
    </pre>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function AICompanion() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages(m => [...m, { id: Date.now(), role: 'user', text: `OPERATOR // ${trimmed}` }]);
    setInput('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
    const reply = getAIReply(trimmed);
    setMessages(m => [...m, { id: Date.now() + 1, role: 'ai', text: reply }]);
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const clearChat = () => setMessages(INITIAL_MESSAGES);

  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div className="px-8 pt-20 pb-5 flex items-center justify-between" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div>
          <div className="font-mono text-[11px] tracking-[0.2em] text-white mb-1">INTEL_COMPANION.AI — INTERACTIVE BRIEFING SYSTEM</div>
          <div className="font-mono text-[10px] flex items-center gap-3" style={{ color: '#444444' }}>
            <span>CONTEXT_LOADED: WALLET_DATA + MARKET_FEED + THREAT_DATABASE</span>
            <span className="flex items-center gap-1.5" style={{ color: '#00ff41' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#00ff41', display: 'inline-block', animation: 'status-pulse 1.5s ease infinite' }} />
              ONLINE
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={clearChat}
            className="font-mono text-[10px] px-3 py-1.5 transition-colors hover:border-[#888] hover:text-white"
            style={{ border: '1px solid #333333', color: '#666666' }}>
            [ CLEAR ]
          </button>
          <button onClick={() => navigate('/dashboard')}
            className="font-mono text-[10px] px-3 py-1.5 transition-colors hover:bg-white hover:text-[#080808]"
            style={{ border: '1px solid #333333', color: '#888888' }}>
            [ VAULT.LOGS → ]
          </button>
        </div>
      </div>

      {/* Chat window */}
      <div className="flex-1 overflow-y-auto px-6 md:px-16 py-8 space-y-4 max-w-[900px] w-full mx-auto" style={{ maxHeight: 'calc(100vh - 240px)' }}>
        {messages.map((msg, i) => (
          <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {msg.role === 'sys' && (
              <div className="font-mono text-[11px] leading-[1.8] px-4 py-3" style={{ color: '#00ff41', background: '#0a0a0a', borderLeft: '2px solid #00ff4122' }}>
                {msg.text}
              </div>
            )}
            {msg.role === 'ai' && (
              <div className="p-5" style={{ background: '#0f0f0f', borderLeft: '2px solid #00ff41' }}>
                <div className="font-mono text-[10px] mb-2" style={{ color: '#00ff4166' }}>GUARDIAN_AI // {new Date().toLocaleTimeString()}</div>
                <AIMessage text={msg.text} isLast={i === messages.length - 1 && !loading} />
              </div>
            )}
            {msg.role === 'user' && (
              <div className="p-5" style={{ background: '#141414', borderLeft: '2px solid #4488ff' }}>
                <div className="font-mono text-[10px] mb-2" style={{ color: '#4488ff66' }}>OPERATOR // {new Date().toLocaleTimeString()}</div>
                <pre className="font-mono text-[12px] leading-[1.8] whitespace-pre-wrap text-white">{msg.text}</pre>
              </div>
            )}
          </motion.div>
        ))}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-5" style={{ background: '#0f0f0f', borderLeft: '2px solid #00ff4166' }}>
            <div className="font-mono text-[12px] flex items-center gap-2" style={{ color: '#00ff41' }}>
              GUARDIAN // PROCESSING
              <span className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.span key={i} className="w-1 h-1 rounded-full" style={{ background: '#00ff41', display: 'inline-block' }}
                    animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, delay: i * 0.3, repeat: Infinity }} />
                ))}
              </span>
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a' }} className="sticky bottom-0">
        <div className="max-w-[900px] mx-auto px-6 md:px-16 py-4">
          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-2 mb-4">
            {SUGGESTIONS.map(s => (
              <button key={s.label} onClick={() => send(s.text)}
                className="font-mono text-[10px] px-3 py-1.5 transition-colors"
                style={{ border: '1px solid #1a1a1a', color: '#555555' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = '#333333'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#555555'; (e.currentTarget as HTMLElement).style.borderColor = '#1a1a1a'; }}>
                [ {s.label} ]
              </button>
            ))}
          </div>

          {/* Text input */}
          <div className="flex items-center gap-4" style={{ borderTop: '1px solid #1a1a1a', paddingTop: '16px' }}>
            <span className="font-mono text-[12px] shrink-0" style={{ color: '#444444' }}>&gt;_ OPERATOR_INPUT:</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') send(input); }}
              placeholder="Ask anything about your portfolio..."
              className="flex-1 bg-transparent font-mono text-[13px] text-white focus:outline-none placeholder-[#2a2a2a]"
              style={{ caretColor: '#00ff41' }}
            />
            <button onClick={() => send(input)} disabled={loading || !input.trim()}
              className="font-mono text-[12px] px-5 py-2.5 text-white hover:bg-white hover:text-[#080808] transition-colors disabled:opacity-40"
              style={{ border: '1px solid #333333' }}>
              [ TRANSMIT ]
            </button>
          </div>

          {/* Context links */}
          <div className="flex gap-4 mt-3">
            {[
              { label: '→ SCANNER.EXE',  path: '/scanner'   },
              { label: '→ THREAT.NET',   path: '/network'   },
              { label: '→ VAULT.LOGS',   path: '/dashboard' },
            ].map(l => (
              <button key={l.path} onClick={() => navigate(l.path)}
                className="font-mono text-[10px] transition-colors hover:text-white"
                style={{ color: '#333333' }}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
