import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Activity, Hash, Shield, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import { DitheringShader } from '../components/ui/dithering-shader';
import VaporizeTextCycle, { Tag } from '../components/ui/vapour-text-effect';

// ─── Reusable helpers ────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.35, delay }}>
      {children}
    </motion.div>
  );
}

function useCountUp(target: number, duration = 800) {
  const [count, setCount] = React.useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const steps = 30;
    const step = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(interval); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, target, duration]);
  return { count, ref };
}

// ─── SECTION 1: HERO ─────────────────────────────────────────────────────────

function HeroShaderBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ w: 1400, h: 900 });
  useEffect(() => {
    const update = () => {
      if (ref.current) setSize({ w: ref.current.offsetWidth, h: ref.current.offsetHeight });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      <DitheringShader
        width={size.w}
        height={size.h}
        shape="wave"
        type="8x8"
        colorBack="#080808"
        colorFront="#ff2424"
        pxSize={3}
        speed={0.45}
        style={{ width: '100%', height: '100%', opacity: 0.18 }}
      />
      {/* Extra red-to-transparent left vignette so text stays sharp */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #080808 35%, transparent 80%)' }} />
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(to top, #080808, transparent)' }} />
    </div>
  );
}

function HeroTerminal() {
  const [address, setAddress] = React.useState('');
  const [error, setError]     = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSubmit = () => {
    const trimmed = address.trim();
    if (!trimmed) { setError('NO_TARGET_SPECIFIED'); inputRef.current?.focus(); return; }
    if (trimmed.length < 16) { setError('INVALID_ADDRESS_FORMAT'); return; }
    setError('');
    navigate(`/scanner?ca=${encodeURIComponent(trimmed)}`);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setAddress(text.trim());
      setError('');
    } catch { setError('CLIPBOARD_ACCESS_DENIED'); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
      className="w-full md:w-[420px] relative font-mono">
      <div style={{ border: `1px solid ${focused ? '#444444' : '#2a2a2a'}`, background: 'rgba(15,15,15,0.92)', backdropFilter: 'blur(2px)', transition: 'border-color 0.1s' }}>

        {/* Title bar */}
        <div className="flex items-center justify-between h-9 px-4" style={{ borderBottom: '1px solid #1a1a1a', background: 'rgba(20,20,20,0.95)' }}>
          <span className="text-[11px]" style={{ color: '#888888' }}>&gt;_ guardian_intel.exe</span>
          <span className="text-[11px]" style={{ color: '#4488ff' }}>v1.2.0-rc</span>
        </div>

        <div className="p-6">
          {/* Label */}
          <div className="font-mono text-[10px] tracking-[0.2em] mb-2 uppercase" style={{ color: '#444444' }}>
            Target Contract Address:
          </div>

          {/* Input row */}
          <div className="relative flex items-center h-11 mb-1"
            style={{ border: `1px solid ${error ? '#ff2424' : focused ? '#ffffff' : '#1a1a1a'}`, background: '#080808', transition: 'border-color 0.1s' }}>
            <Search className="absolute left-3 w-4 h-4 shrink-0" style={{ color: focused ? '#ffffff' : '#444444', transition: 'color 0.1s' }} />
            <input
              ref={inputRef}
              type="text"
              value={address}
              onChange={e => { setAddress(e.target.value); setError(''); }}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="PASTE CONTRACT ADDRESS..."
              className="w-full h-full bg-transparent pl-10 pr-20 text-[13px] text-white placeholder-[#333333] focus:outline-none"
              style={{ caretColor: '#00ff41', letterSpacing: '0.05em' }}
            />
            {/* Inline actions */}
            {address ? (
              <button onClick={() => { setAddress(''); setError(''); inputRef.current?.focus(); }}
                className="absolute right-3 font-mono text-[10px] transition-colors"
                style={{ color: '#444444' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ff2424'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#444444'}>
                [CLR]
              </button>
            ) : (
              <button onClick={handlePaste}
                className="absolute right-3 font-mono text-[10px] transition-colors"
                style={{ color: '#444444' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ffffff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#444444'}>
                [PST]
              </button>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="font-mono text-[10px] mb-2" style={{ color: '#ff2424' }}>
              ERR: {error}
            </div>
          )}

          {/* Deploy button */}
          <button
            onClick={handleSubmit}
            className="mt-3 w-full h-[52px] flex items-center justify-center gap-2 font-mono text-[12px] text-white tracking-[0.2em] uppercase transition-colors"
            style={{ background: address.trim().length > 10 ? '#1f1f1f' : '#141414', border: `1px solid ${address.trim().length > 10 ? '#444444' : '#2a2a2a'}` }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = '#ffffff';
              (e.currentTarget as HTMLElement).style.color = '#080808';
              (e.currentTarget as HTMLElement).style.borderColor = '#ffffff';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = address.trim().length > 10 ? '#1f1f1f' : '#141414';
              (e.currentTarget as HTMLElement).style.color = '#ffffff';
              (e.currentTarget as HTMLElement).style.borderColor = address.trim().length > 10 ? '#444444' : '#2a2a2a';
            }}>
            <Activity className="w-4 h-4" />
            DEPLOY SCANNER
          </button>

          {/* Status */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-[10px] flex items-center gap-1.5" style={{ color: '#00ff41' }}>
              SYS.ACTIVE <span className="cursor-blink">|</span>
            </div>
            {address && (
              <div className="text-[9px]" style={{ color: '#444444' }}>
                {address.length} CHARS
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Corner brackets */}
      <span className="absolute -top-3 -right-3 w-10 h-10 pointer-events-none" style={{ borderTop: '1px solid #333333', borderRight: '1px solid #333333' }} />
      <span className="absolute -bottom-3 -left-3 w-10 h-10 pointer-events-none" style={{ borderBottom: '1px solid #333333', borderLeft: '1px solid #333333' }} />
    </motion.div>
  );
}

function Hero() {
  return (
    <section style={{ minHeight: '100vh', background: '#080808' }} className="flex items-center relative overflow-hidden pt-12">
      {/* WebGL dithering wave background */}
      <HeroShaderBackground />

      {/* Subtle sharp grid on top */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '64px 64px' }} />

      <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 py-24 flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
        {/* Left */}
        <div className="w-full md:w-[55%]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
            className="inline-flex items-center gap-2 font-mono text-[11px] text-[#888888] px-3 py-1.5 mb-12"
            style={{ border: '1px solid #1a1a1a', background: 'rgba(8,8,8,0.8)' }}>
            <span className="w-2 h-2 status-blink" style={{ background: '#00ff41' }}></span>
            SYS.STATUS = [ONLINE]
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display font-black uppercase leading-[0.9] tracking-tight text-white"
              style={{ fontSize: 'clamp(64px, 9vw, 112px)', letterSpacing: '-0.02em' }}>
              Fatal<br />Errors<br />
              <span className="relative inline-block" style={{ color: '#ff2424' }}>
                Prevented.
                <span className="absolute inset-y-1/2 -left-[3%] w-[106%] h-[3px]" style={{ background: '#ff2424', transform: 'translateY(-50%)' }} />
              </span>
            </motion.h1>
          </div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
            className="font-mono text-[13px] leading-[1.8] mt-8 mb-12 max-w-[440px]" style={{ color: '#888888' }}>
            Guardian parses Solana smart contracts in strict real-time. Translates malicious vectors into plain English. Built for the Bags.fm ecosystem. No CS degree required.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-4 font-mono text-[12px] uppercase tracking-[0.15em]">
            <Link to="/scanner"
              className="px-7 py-3.5 text-white flex items-center gap-2 hover:bg-white hover:text-[#080808] transition-colors"
              style={{ border: '1px solid #ffffff' }}>
              Initialize Scan <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/network"
              className="px-6 py-3.5 flex items-center gap-2 transition-colors"
              style={{ border: '1px solid #333333', color: '#888888' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#666666'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#333333'; (e.currentTarget as HTMLElement).style.color = '#888888'; }}>
              ▶ Threat.Net
            </Link>
          </motion.div>
        </div>

        {/* Right: Live terminal */}
        <HeroTerminal />
      </div>
    </section>
  );
}


// ─── SECTION 2: SOCIAL PROOF MARQUEE ─────────────────────────────────────────

function SocialProof() {
  const items = ['BUILT ON SOLANA', 'BAGS.FM NATIVE', 'HELIUS RPC', '$18.2B PROTECTED', '99.2% ACCURACY', '247K+ SCANS', 'ZERO WALLET EXPOSURE', 'OPEN BETA'];
  return (
    <div className="overflow-hidden py-3" style={{ borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a', background: '#080808' }}>
      <motion.div className="flex gap-12 whitespace-nowrap" animate={{ x: [0, -1200] }} transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-mono text-[10px] tracking-[0.2em] flex items-center gap-10" style={{ color: '#444444' }}>
            {item} <span className="w-1 h-1 rounded-full inline-block" style={{ background: '#2a2a2a' }}></span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── SECTION 3: FEATURES ─────────────────────────────────────────────────────

const FEATURES = [
  { n: '01', tag: 'THREAT_SCANNER.EXE',  title: 'INSTANT CONTRACT ANALYSIS',      to: '/features/scanner',   body: '47 independent threat vectors assessed in under 10 seconds. Contract ownership, liquidity lock status, holder concentration, honeypot detection, social verification.' },
  { n: '02', tag: 'VAULT_GUARDIAN.SYS',  title: '24/7 WALLET SURVEILLANCE',       to: '/features/vault',     body: 'Connect once. Monitored indefinitely. Real-time alerts dispatched on whale movement, liquidity extraction, developer wallet activity, drainer contract detection.' },
  { n: '03', tag: 'INTEL_COMPANION.AI',  title: 'AI THREAT BRIEFING',             to: '/features/ai',        body: 'Not a documentation bot. A genuine intelligence briefing system. Queries your portfolio context, current threat landscape, and delivers actionable recommendations in plain English.' },
  { n: '04', tag: 'THREAT.NET COMMUNITY',title: 'COLLECTIVE INTELLIGENCE NETWORK',to: '/features/network',   body: 'Human analysts submit threat reports. Community verifies. Contributors earn $BAGS. The network identifies what algorithms cannot — emerging extraction patterns before they execute.' },
  { n: '05', tag: 'BROWSER_AGENT.EXT',   title: 'PERIMETER DEFENSE LAYER',        to: '/features/perimeter', body: 'Extension deploys across all DEX interfaces. Threat scores overlay automatically. Zero data transmitted to central servers. Local-first architecture.' },
  { n: '06', tag: 'COMMUNITY_BOT.SYS',   title: 'NETWORK DEFENSE DEPLOYMENT',     to: '/features/bot',       body: 'Deploy Guardian across Telegram and Discord communities. Contract posted in chat triggers automatic threat assessment. Protect your entire network.' },
];

function Features() {
  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-32">
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4 flex items-center gap-2" style={{ color: '#4488ff' }}>
            <Hash className="w-3 h-3" /> SYSTEM CAPABILITIES
          </div>
          <h2 className="font-display font-black text-white uppercase mb-24" style={{ fontSize: 'clamp(36px, 5vw, 56px)', letterSpacing: '-0.02em' }}>
            THE FULL ARSENAL.
          </h2>
        </FadeIn>
        <div className="space-y-0" style={{ border: '1px solid #1a1a1a' }}>
          {FEATURES.map((f, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8 px-8 py-12 group cursor-pointer"
                style={{ borderBottom: i < FEATURES.length - 1 ? '1px solid #1a1a1a' : 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <div className="font-display font-black text-[56px] leading-none w-20 shrink-0" style={{ color: '#1a1a1a' }}>{f.n}.</div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] tracking-[0.2em] mb-2" style={{ color: '#444444' }}>{f.tag}</div>
                  <h3 className="font-display font-black text-[28px] text-white uppercase mb-3 tracking-tight">{f.title}</h3>
                  <p className="font-mono text-[12px] leading-[1.8] max-w-lg" style={{ color: '#666666' }}>{f.body}</p>
                </div>
                <Link to={f.to} className="shrink-0 font-mono text-[11px] px-5 py-2.5 transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-2"
                  style={{ border: '1px solid #ffffff', color: '#ffffff' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#080808'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}>
                  EXPLORE →
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 4: PROBLEM / SOLUTION ───────────────────────────────────────────

const VECTORS_DEMO = [
  { tag: '[CRIT]', c: '#ff2424', label: 'MINT_AUTH',    detail: 'ACTIVE — UNLIMITED SUPPLY POSSIBLE', dot: '●', expand: 'Developer retains active mint authority. Can generate unlimited tokens at any time, instantly diluting your position to zero.' },
  { tag: '[CRIT]', c: '#ff2424', label: 'HOLDER_CONC',  detail: '89% — 3 WALLETS DOMINANT',           dot: '●', expand: 'Three wallets hold 89.3% of circulating supply. Coordinated dump execution requires only those three wallets to act together.' },
  { tag: '[WARN]', c: '#ffaa00', label: 'LIQ_LOCK',     detail: 'EXPIRES IN 48H',                     dot: '◐', expand: 'Liquidity lock expires in 47 hours, 23 minutes. After expiry, LP can be pulled instantly — price to zero.' },
  { tag: '[WARN]', c: '#ffaa00', label: 'TOKEN_AGE',    detail: '72 HRS SINCE DEPLOY',                dot: '◐', expand: 'Token is only 72 hours old. Insufficient on-chain history to assess long-term holder behavior or developer pattern.' },
  { tag: '[PASS]', c: '#00ff41', label: 'OWNERSHIP',    detail: 'RENOUNCED — CONFIRMED',              dot: '○', expand: 'Upgrade authority has been burned. Developer cannot modify program logic. Ownership renouncement confirmed on-chain.' },
  { tag: '[PASS]', c: '#00ff41', label: 'FREEZE_AUTH',  detail: 'NULL — CONFIRMED',                   dot: '○', expand: 'Freeze authority is null. Developer cannot freeze token accounts. Your ability to sell is protected.' },
];

function ProblemSolution() {
  const [expanded, setExpanded] = React.useState<number | null>(null);
  const [modal, setModal] = React.useState<'exit' | 'alert' | null>(null);
  const [exitStep, setExitStep] = React.useState(0); // 0=confirm 1=executing 2=done
  const [alertForm, setAlertForm] = React.useState({ telegram: '', threshold: '25', mode: 'CRITICAL' });
  const [alertSaved, setAlertSaved] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  // Animated score counter
  const [displayScore, setDisplayScore] = React.useState(0);
  const scoreRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let i = 0;
        const target = 23;
        const id = setInterval(() => {
          i += 2;
          setDisplayScore(Math.min(i, target));
          if (i >= target) clearInterval(id);
        }, 35);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    if (scoreRef.current) obs.observe(scoreRef.current);
    return () => obs.disconnect();
  }, []);

  const handleExit = async () => {
    setExitStep(1);
    await new Promise(r => setTimeout(r, 1800));
    setExitStep(2);
  };

  const handleAlertSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAlertSaved(true);
    setTimeout(() => { setAlertSaved(false); setModal(null); }, 1400);
  };

  const handleShare = async () => {
    const report = `GUARDIAN THREAT REPORT — TOKEN: $EXAMPLE
GUARDIAN_SCORE: 23/100 — CRITICAL RISK
SESSION: 0xA2F4 | 47/47 VECTORS

CRITICAL: MINT_AUTH — Active. Unlimited supply possible.
CRITICAL: HOLDER_CONC — 89% in 3 wallets.
WARNING: LIQ_LOCK — Expires in 48h.
WARNING: TOKEN_AGE — 72hrs since deploy.
PASS: OWNERSHIP — Renounced.
PASS: FREEZE_AUTH — Null.

AI VERDICT: Classic extraction pattern. Immediate exit recommended.
CONFIDENCE: 94.7%

Analyzed by GUARDIAN // guardian.so`;
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      {/* ── Modals ── */}
      {modal === 'exit' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={e => { if (e.target === e.currentTarget && exitStep !== 1) setModal(null); }}>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md font-mono" style={{ border: '1px solid #ff2424', background: '#080808' }}>
            <div className="flex items-center justify-between px-6 py-3" style={{ borderBottom: '1px solid #1a1a1a', background: '#0f0f0f' }}>
              <span className="text-[11px]" style={{ color: '#ff2424' }}>EXIT_POSITION.EXE</span>
              {exitStep !== 1 && <button onClick={() => { setModal(null); setExitStep(0); }} className="text-[#444444] hover:text-white text-[18px] leading-none">×</button>}
            </div>
            <div className="p-8">
              {exitStep === 0 && (
                <>
                  <div className="text-[11px] mb-6" style={{ color: '#888888' }}>
                    You are about to mark <span className="text-white">$EXAMPLE</span> for immediate exit. This will:<br /><br />
                    — Set a sell alert at current price<br />
                    — Flag contract as CRITICAL in your vault<br />
                    — Dispatch Telegram notification
                  </div>
                  <div className="text-[11px] mb-8 px-4 py-3" style={{ border: '1px solid #ff2424', color: '#ff2424', background: 'rgba(255,36,36,0.05)' }}>
                    ⚠ GUARDIAN SCORE: 23/100 — HIGH PROBABILITY EXTRACTION
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleExit}
                      className="flex-1 py-3 text-[12px] tracking-[0.15em] font-bold transition-colors hover:bg-[#ff2424]"
                      style={{ border: '1px solid #ff2424', color: '#ff2424' }}>
                      CONFIRM EXIT
                    </button>
                    <button onClick={() => { setModal(null); setExitStep(0); }}
                      className="px-6 py-3 text-[12px] transition-colors"
                      style={{ border: '1px solid #333333', color: '#888888' }}>
                      CANCEL
                    </button>
                  </div>
                </>
              )}
              {exitStep === 1 && (
                <div className="text-center py-4">
                  <div className="text-[11px] mb-6" style={{ color: '#00ff41' }}>&gt;_ EXECUTING EXIT PROTOCOL...<span className="cursor-blink">|</span></div>
                  <div className="space-y-3 text-left text-[11px]" style={{ color: '#444444' }}>
                    {['SETTING PRICE ALERT...', 'FLAGGING CONTRACT IN VAULT...', 'QUEUING TELEGRAM DISPATCH...'].map((s, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="status-blink w-2 h-2 inline-block" style={{ background: '#00ff41' }}></span>
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {exitStep === 2 && (
                <div className="text-center py-4">
                  <div className="text-[32px] mb-4">✓</div>
                  <div className="text-[14px] text-white mb-2">EXIT PROTOCOL COMPLETE</div>
                  <div className="text-[11px] mb-6" style={{ color: '#888888' }}>Alert set. Contract flagged. Notification queued.</div>
                  <button onClick={() => { setModal(null); setExitStep(0); }}
                    className="font-mono text-[11px] px-6 py-3 transition-colors hover:bg-white hover:text-[#080808]"
                    style={{ border: '1px solid #ffffff', color: '#ffffff' }}>
                    CLOSE
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {modal === 'alert' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={e => { if (e.target === e.currentTarget) setModal(null); }}>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md font-mono" style={{ border: '1px solid #1a1a1a', background: '#080808' }}>
            <div className="flex items-center justify-between px-6 py-3" style={{ borderBottom: '1px solid #1a1a1a', background: '#0f0f0f' }}>
              <span className="text-[11px]" style={{ color: '#888888' }}>SET_ALERT.CONFIG</span>
              <button onClick={() => setModal(null)} className="text-[#444444] hover:text-white text-[18px] leading-none">×</button>
            </div>
            <form onSubmit={handleAlertSave} className="p-8 flex flex-col gap-6">
              <div>
                <label className="block text-[10px] tracking-[0.2em] mb-2" style={{ color: '#444444' }}>TELEGRAM_HANDLE</label>
                <input type="text" value={alertForm.telegram} onChange={e => setAlertForm(f => ({ ...f, telegram: e.target.value }))}
                  placeholder="@your_handle"
                  className="w-full px-4 py-3 bg-transparent text-[13px] text-white placeholder-[#333333] focus:outline-none"
                  style={{ border: '1px solid #1a1a1a', caretColor: '#00ff41' }}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = '#ffffff'}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = '#1a1a1a'}
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.2em] mb-2" style={{ color: '#444444' }}>SCORE_THRESHOLD (alert if score below)</label>
                <input type="number" min="1" max="100" value={alertForm.threshold}
                  onChange={e => setAlertForm(f => ({ ...f, threshold: e.target.value }))}
                  className="w-full px-4 py-3 bg-transparent text-[13px] text-white focus:outline-none"
                  style={{ border: '1px solid #1a1a1a', caretColor: '#00ff41' }}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = '#ffffff'}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = '#1a1a1a'}
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.2em] mb-3" style={{ color: '#444444' }}>ALERT_MODE</label>
                <div className="flex gap-3">
                  {['CRITICAL', 'WARNING', 'ALL'].map(m => (
                    <button key={m} type="button" onClick={() => setAlertForm(f => ({ ...f, mode: m }))}
                      className="flex-1 py-2.5 text-[10px] tracking-[0.1em] transition-colors"
                      style={{ border: `1px solid ${alertForm.mode === m ? '#ffffff' : '#1a1a1a'}`, color: alertForm.mode === m ? '#ffffff' : '#444444', background: alertForm.mode === m ? '#141414' : 'transparent' }}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit"
                className="w-full py-3 text-[12px] tracking-[0.15em] transition-colors hover:bg-white hover:text-[#080808]"
                style={{ border: '1px solid #ffffff', color: '#ffffff' }}>
                {alertSaved ? '✓ ALERT SAVED' : 'SAVE ALERT'}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Section header */}
      <div className="px-8 md:px-16 pt-24 pb-16" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4 flex items-center gap-2" style={{ color: '#00ff41' }}>
            <span className="w-1.5 h-1.5 status-blink" style={{ background: '#00ff41', display: 'inline-block' }}></span>
            # THREAT NEUTRALIZATION PROTOCOL
          </div>
          <h2 className="font-display font-black uppercase" style={{ fontSize: 'clamp(52px, 8vw, 100px)', letterSpacing: '-0.03em', lineHeight: 0.88, color: '#ffffff' }}>
            ONE SCORE.<br />
            <span style={{ color: '#ff2424' }}>ZERO</span> CONFUSION.
          </h2>
        </FadeIn>
      </div>

      {/* Terminal header */}
      <div className="flex items-center justify-between px-8 md:px-16 h-10" style={{ background: '#0f0f0f', borderBottom: '1px solid #1a1a1a' }}>
        <div className="font-mono text-[11px] flex items-center gap-2" style={{ color: '#00ff41' }}>
          &gt;_ THREAT_ASSESSMENT.EXE — RUNNING <span className="cursor-blink ml-1">|</span>
        </div>
        <div className="font-mono text-[10px]" style={{ color: '#4488ff' }}>SESSION_ID: 0xA2F4 · 47/47 VECTORS</div>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col lg:flex-row" style={{ minHeight: '560px' }}>

        {/* LEFT: Animated score */}
        <div ref={scoreRef} className="w-full lg:w-[40%] flex flex-col items-center justify-center py-16 px-8 relative"
          style={{ borderRight: '1px solid #1a1a1a', background: '#080808' }}>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <span className="font-display font-black select-none" style={{ fontSize: '380px', color: '#0f0f0f', lineHeight: 1, letterSpacing: '-0.05em' }}>
              {displayScore}
            </span>
          </div>
          <div className="text-center relative z-10">
            <div className="font-mono text-[11px] tracking-[0.3em] mb-4" style={{ color: '#ff2424' }}>GUARDIAN_SCORE</div>
            <div className="font-display font-black leading-none" style={{ fontSize: 'clamp(120px, 18vw, 220px)', color: '#ff2424', letterSpacing: '-0.05em' }}>
              {displayScore}
            </div>
            <div className="flex items-center justify-center gap-2 mt-2 mb-8">
              <span className="font-mono text-[16px]" style={{ color: '#444444' }}>/</span>
              <span className="font-mono text-[24px] font-bold" style={{ color: '#444444' }}>100</span>
            </div>
            <div className="relative h-[6px] w-full max-w-xs mx-auto mb-3" style={{ background: '#1a1a1a' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #ff2424 0%, #ffaa00 50%, #00ff41 100%)', opacity: 0.15 }} />
              <div className="absolute left-0 top-0 h-full transition-all duration-700" style={{ width: `${displayScore}%`, background: '#ff2424' }} />
              <div className="absolute top-[-4px] h-[14px] w-[2px] transition-all duration-700" style={{ left: `${displayScore}%`, background: '#ffffff' }} />
            </div>
            <div className="flex justify-between font-mono text-[9px] max-w-xs mx-auto mb-8" style={{ color: '#444444' }}>
              <span>CRITICAL</span><span>RISK</span><span>SAFE</span>
            </div>
            <div className="font-mono text-[11px] tracking-[0.3em] px-4 py-2 inline-block" style={{ border: '1px solid #ff2424', color: '#ff2424' }}>
              CRITICAL RISK DETECTED
            </div>
          </div>
        </div>

        {/* RIGHT: Vectors + verdict + actions */}
        <div className="w-full lg:w-[60%] flex flex-col" style={{ background: '#0a0a0a' }}>

          {/* Vector rows — clickable to expand */}
          <div className="flex-1">
            {VECTORS_DEMO.map((row, i) => (
              <div key={i}>
                <div className="flex items-center gap-4 px-8 py-5 cursor-pointer select-none"
                  style={{ borderBottom: '1px solid #141414' }}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#111111'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                  <span className="text-[14px] shrink-0" style={{ color: row.c }}>{row.dot}</span>
                  <span className="font-mono text-[11px] shrink-0 w-16" style={{ color: row.c }}>{row.tag}</span>
                  <span className="font-mono text-[12px] font-bold text-white shrink-0 w-36">{row.label}</span>
                  <span className="flex-1 border-b border-dotted" style={{ borderColor: '#1a1a1a' }}></span>
                  <span className="font-mono text-[11px] mr-3" style={{ color: '#666666' }}>{row.detail}</span>
                  <span className="font-mono text-[10px] shrink-0" style={{ color: '#333333' }}>{expanded === i ? '▲' : '▼'}</span>
                </div>
                {expanded === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="px-8 py-4 font-mono text-[11px] leading-[1.8]"
                    style={{ borderBottom: '1px solid #141414', color: '#666666', background: '#0d0d0d', borderLeft: `3px solid ${row.c}` }}>
                    {row.expand}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* AI verdict */}
          <div className="px-8 py-6" style={{ borderTop: '1px solid #1a1a1a', background: '#080808', borderLeft: '3px solid #ff2424' }}>
            <div className="font-mono text-[10px] mb-3 flex items-center gap-2" style={{ color: '#444444' }}>
              AI_VERDICT // <span style={{ color: '#00ff41' }}>ANALYSIS COMPLETE</span>
            </div>
            <p className="font-mono text-[12px] leading-[1.9]" style={{ color: '#888888' }}>
              Classic extraction pattern confirmed. Developer retains mint capability. Three wallets control 89% of circulating supply. Liquidity lock expires in 48 hours.{' '}
              <span className="text-white font-bold">Immediate exit recommended.</span>
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 px-8 py-6 font-mono text-[11px] tracking-[0.1em]"
            style={{ borderTop: '1px solid #1a1a1a', background: '#0f0f0f' }}>
            <button onClick={() => { setModal('exit'); setExitStep(0); }}
              className="px-5 py-3 transition-colors hover:bg-[#ff2424] hover:text-white"
              style={{ border: '1px solid #ff2424', color: '#ff2424' }}>
              [ EXIT_POSITION ]
            </button>
            <button onClick={() => setModal('alert')}
              className="px-5 py-3 transition-colors hover:border-[#666] hover:text-white"
              style={{ border: '1px solid #333333', color: '#888888' }}>
              [ SET_ALERT ]
            </button>
            <button onClick={handleShare}
              className="px-5 py-3 transition-colors"
              style={{ border: `1px solid ${copied ? '#00ff41' : '#333333'}`, color: copied ? '#00ff41' : '#888888' }}>
              {copied ? '[ ✓ COPIED ]' : '[ SHARE_REPORT ]'}
            </button>
            <div className="ml-auto flex items-center gap-2 font-mono text-[10px]" style={{ color: '#444444' }}>
              <span className="w-1.5 h-1.5 status-blink" style={{ background: '#ff2424', display: 'inline-block' }}></span>
              CONFIDENCE: 94.7%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5: HOW IT WORKS ──────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      n: '01', t: 'INPUT_TARGET',
      d: 'Paste any Solana contract address. Source from DEX, Telegram, Twitter. No preparation required.',
      accent: '#4488ff',
      icon: '⌗',
    },
    {
      n: '02', t: 'DEPLOY_ANALYSIS',
      d: '47 threat vectors assessed in parallel. Helius, Bags API, social verification, contract parsing. 10 second execution.',
      accent: '#ffaa00',
      icon: '◈',
    },
    {
      n: '03', t: 'RECEIVE_BRIEFING',
      d: 'Guardian Score returned. AI verdict in plain English. Recommended action. One number. One decision.',
      accent: '#00ff41',
      icon: '✓',
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineWidth, setLineWidth] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate the connecting line
          let w = 0;
          const id = setInterval(() => {
            w += 2;
            setLineWidth(Math.min(w, 100));
            if (w >= 100) clearInterval(id);
          }, 12);
          // Reveal steps sequentially
          steps.forEach((_, i) => {
            setTimeout(() => setActiveStep(i), 300 + i * 280);
          });
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div ref={sectionRef} className="max-w-[1400px] mx-auto px-8 md:px-16 py-32">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-20"
        >
          <div className="font-mono text-[11px] tracking-[0.2em]" style={{ color: '#888888' }}># EXECUTION PROTOCOL</div>
          <div className="flex-1 h-px" style={{ background: '#1a1a1a' }} />
          <div className="font-mono text-[10px]" style={{ color: '#333333' }}>3 STEPS · 10 SEC</div>
        </motion.div>

        {/* Steps */}
        <div className="relative flex flex-col md:flex-row gap-0">

          {/* Animated connecting line (desktop) */}
          <div className="hidden md:block absolute top-[15px] left-0 w-full h-px" style={{ background: '#1a1a1a' }}>
            <div
              ref={lineRef}
              className="h-full transition-none"
              style={{
                width: `${lineWidth}%`,
                background: 'linear-gradient(to right, #4488ff, #ffaa00, #00ff41)',
                transition: 'width 0.05s linear',
                boxShadow: lineWidth > 0 ? '0 0 8px rgba(68,136,255,0.4)' : 'none',
              }}
            />
          </div>

          {steps.map((s, i) => (
            <motion.div
              key={i}
              className="flex-1 pr-8 md:pr-16 relative"
              initial={{ opacity: 0, y: 32 }}
              animate={activeStep >= i ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Step number circle */}
              <motion.div
                className="w-8 h-8 flex items-center justify-center font-mono text-[12px] mb-8 relative z-10"
                animate={activeStep >= i ? {
                  borderColor: s.accent,
                  color: s.accent,
                  boxShadow: [`0 0 0px ${s.accent}00`, `0 0 14px ${s.accent}66`, `0 0 6px ${s.accent}33`],
                } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  border: `1px solid #333333`,
                  background: '#080808',
                  color: '#555555',
                }}
              >
                {i + 1}
              </motion.div>

              {/* Card */}
              <motion.div
                className="p-6 cursor-default"
                style={{ border: '1px solid #1a1a1a' }}
                whileHover={{
                  borderColor: s.accent,
                  background: '#0d0d0d',
                  transition: { duration: 0.2 },
                }}
              >
                {/* Icon */}
                <div className="font-mono text-[22px] mb-4" style={{ color: s.accent }}>{s.icon}</div>

                {/* Tag label — slides in */}
                <motion.div
                  className="font-mono text-[10px] tracking-[0.2em] mb-3 overflow-hidden"
                  style={{ color: s.accent }}
                  initial={{ width: 0, opacity: 0 }}
                  animate={activeStep >= i ? { width: 'auto', opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  {s.n} // {s.t}
                </motion.div>

                {/* Description */}
                <p className="font-mono text-[12px] leading-[1.9]" style={{ color: '#666666' }}>
                  {s.d}
                </p>

                {/* Bottom accent bar */}
                <motion.div
                  className="mt-5 h-px"
                  initial={{ scaleX: 0 }}
                  animate={activeStep >= i ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
                  style={{
                    background: `linear-gradient(to right, ${s.accent}, transparent)`,
                    transformOrigin: 'left',
                  }}
                />
              </motion.div>

              {/* Step connector on mobile */}
              {i < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-6">
                  <motion.div
                    className="w-px"
                    initial={{ height: 0 }}
                    animate={activeStep >= i ? { height: 40 } : { height: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    style={{ background: s.accent, opacity: 0.4 }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom timestamp row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex gap-8 mt-16 font-mono text-[10px]"
          style={{ color: '#333333', borderTop: '1px solid #1a1a1a', paddingTop: '16px' }}
        >
          <span>AVG_EXECUTION: 8.4s</span>
          <span>VECTORS_CHECKED: 47</span>
          <span>UPTIME: 99.97%</span>
        </motion.div>

      </div>
    </section>
  );
}

// ─── SECTION 6: TESTIMONIALS ──────────────────────────────────────────────────

const TESTIMONIALS = [
  { handle: 'OPERATOR_7xKX', tier: 'ELITE_TIER', saved: '$4,200', text: 'Guardian flagged a mint authority issue 4 minutes before someone dumped. I exited with $4,200 profit. Would have lost it all.', score: 19 },
  { handle: 'OPERATOR_mN3P', tier: 'ANALYST_TIER', saved: '$840', text: 'The AI briefing is insane. It told me exactly why a token was suspicious in plain English. No more copying contract addresses into 6 different tools.', score: 31 },
  { handle: 'OPERATOR_9qR2', tier: 'ANALYST_TIER', saved: '$12,500', text: 'I trusted my gut. Guardian said exit. I ignored it. Lost $12,500. Now I never trade without running the scanner first.', score: 11 },
];

function Testimonials() {
  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-32">
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#888888' }}># OPERATOR.LOGS</div>
          <h2 className="font-display font-black text-white uppercase mb-24" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
            FIELD REPORTS.
          </h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-0" style={{ border: '1px solid #1a1a1a' }}>
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.06}>
              <div className="p-8 flex flex-col gap-6 hover:bg-[#0f0f0f] transition-colors"
                style={{ borderRight: i < 2 ? '1px solid #1a1a1a' : 'none' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-mono text-[12px] text-white mb-1">{t.handle}</div>
                    <div className="font-mono text-[10px]" style={{ color: '#4488ff' }}>[{t.tier}]</div>
                  </div>
                  <div className="text-center">
                    <div className="font-display font-black text-[32px]" style={{ color: '#00ff41' }}>{t.saved}</div>
                    <div className="font-mono text-[9px]" style={{ color: '#444444' }}>PRESERVED</div>
                  </div>
                </div>
                <p className="font-mono text-[12px] leading-[1.8]" style={{ color: '#666666' }}>"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid #1a1a1a' }}>
                  <div className="font-mono text-[10px]" style={{ color: '#444444' }}>GUARDIAN_SCORE_AT_ALERT:</div>
                  <div className="font-mono text-[14px] font-bold" style={{ color: '#ff2424' }}>{t.score}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 7: STATS BAR ────────────────────────────────────────────────────

function StatCard({ val, fmt, label, color }: { val: number; fmt: (n: number) => string; label: string; color: string }) {
  const { count, ref } = useCountUp(val);
  return (
    <div ref={ref} className="p-10 text-center">
      <div className="font-display font-black text-[44px]" style={{ color }}>{fmt(count)}</div>
      <div className="font-mono text-[10px] tracking-[0.1em] mt-1" style={{ color: '#444444' }}>{label}</div>
    </div>
  );
}

// ─── VAPORIZE BANNER ─────────────────────────────────────────────────────────

function VaporizeBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [mountKey, setMountKey] = useState(0);

  // Observe when the section enters the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true);
          // Remount the canvas component AFTER layout is settled so wrapperSize is non-zero
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setMountKey(k => k + 1));
          });
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView]);

  return (
    <div
      ref={sectionRef}
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
        height: '200px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Label */}
      <div
        className="absolute top-4 left-8 font-mono text-[10px] tracking-[0.25em]"
        style={{ color: '#ff2424', zIndex: 2 }}
      >
        // GUARDIAN_IMPACT
      </div>

      {/* Canvas fills the entire banner — absolute so ResizeObserver measures parent correctly */}
      {inView && (
        <div
          key={mountKey}
          style={{ position: 'absolute', inset: 0 }}
        >
          <VaporizeTextCycle
            texts={['PROTECTED', 'PREVENTED', 'SECURED', 'DETECTED', 'GUARDED']}
            font={{
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: '130px',
              fontWeight: 900,
            }}
            color="rgb(255, 36, 36)"
            spread={5}
            density={7}
            animation={{ vaporizeDuration: 2, fadeInDuration: 0.8, waitDuration: 1 }}
            direction="left-to-right"
            alignment="center"
            tag={Tag.H2}
          />
        </div>
      )}
    </div>
  );
}

function StatsBar() {
  return (
    <div style={{ background: '#0f0f0f', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
      <div className="grid grid-cols-2 md:grid-cols-4">
        <div style={{ borderRight: '1px solid #1a1a1a' }}>
          <StatCard val={247391} fmt={n => n.toLocaleString()} label="CONTRACTS ANALYZED" color="#ffffff" />
        </div>
        <div style={{ borderRight: '1px solid #1a1a1a' }}>
          <StatCard val={18} fmt={n => `$${n}.2B`} label="VALUE PROTECTED" color="#ffffff" />
        </div>
        <div style={{ borderRight: '1px solid #1a1a1a' }}>
          <StatCard val={992} fmt={n => `${(n / 10).toFixed(1)}%`} label="DETECTION ACCURACY" color="#00ff41" />
        </div>
        <div>
          <StatCard val={49} fmt={n => `${(n / 10).toFixed(1)} / 5`} label="OPERATOR RATING" color="#ffffff" />
        </div>
      </div>
    </div>
  );
}

// ─── SECTION 8: PRICING ───────────────────────────────────────────────────────

const TIERS = [
  {
    id: 'TIER_01 // SCOUT', price: 'FREE_ACCESS', priceColor: '#ffffff',
    features: [
      { t: 'MANUAL_SCANNING', a: true },
      { t: 'BASIC_THREAT_SCORE', a: true },
      { t: '5 SCANS / DAY', a: true },
      { t: 'WALLET_GUARD_24/7', a: false },
      { t: 'AI_INTEL_BRIEFING', a: false },
      { t: '$BAGS_REWARDS', a: false },
    ],
    cta: 'START FREE', to: '/scanner', featured: false,
  },
  {
    id: 'TIER_02 // ANALYST', price: '$9 / CYCLE', priceColor: '#ffffff',
    features: [
      { t: 'UNLIMITED SCANNING', a: true },
      { t: 'FULL_THREAT_SCORE', a: true },
      { t: 'WALLET_GUARD_24/7', a: true },
      { t: 'AI_INTEL_BRIEFING', a: true },
      { t: '$BAGS_REWARDS', a: false },
      { t: 'ELITE_NETWORK', a: false },
    ],
    cta: 'SUBSCRIBE', to: '/dashboard', featured: true,
  },
  {
    id: 'TIER_03 // ELITE', price: 'STAKE $BAGS', priceColor: '#00ff41',
    features: [
      { t: 'UNLIMITED SCANNING', a: true },
      { t: 'FULL_THREAT_SCORE', a: true },
      { t: 'WALLET_GUARD_24/7', a: true },
      { t: 'AI_INTEL_BRIEFING', a: true },
      { t: '$BAGS_REWARDS', a: true },
      { t: 'ELITE_NETWORK', a: true },
    ],
    cta: 'STAKE NOW', to: '/dashboard', featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-32">
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#ffffff' }}># ACCESS TIERS</div>
          <h2 className="font-display font-black text-white uppercase mb-24" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
            CHOOSE ACCESS LEVEL.
          </h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-0">
          {TIERS.map((tier, i) => (
            <FadeIn key={i} delay={i * 0.07}>
              <div className="p-10 flex flex-col gap-8"
                style={{ border: tier.featured ? '1px solid #333333' : '1px solid #1a1a1a', background: '#0f0f0f', position: 'relative' }}>
                {tier.featured && (
                  <div className="absolute top-0 right-0 font-mono text-[9px] px-3 py-1 tracking-widest" style={{ background: '#ffffff', color: '#080808' }}>
                    RECOMMENDED
                  </div>
                )}
                <div className="font-mono text-[11px] tracking-[0.2em]" style={{ color: '#888888' }}>{tier.id}</div>
                <div className="font-mono text-[28px] font-bold" style={{ color: tier.priceColor }}>{tier.price}</div>
                <div className="flex flex-col gap-3">
                  {tier.features.map((f, j) => (
                    <div key={j} className="font-mono text-[11px] flex items-center gap-2"
                      style={{ color: f.a ? '#666666' : '#2a2a2a', textDecoration: f.a ? 'none' : 'line-through' }}>
                      <span>{f.a ? '→' : '—'}</span> [{f.t}]
                    </div>
                  ))}
                </div>
                <Link to={tier.to}
                  className="font-mono text-[11px] text-center py-3.5 uppercase tracking-[0.15em] hover:bg-white hover:text-[#080808] transition-colors"
                  style={{ border: tier.featured ? '1px solid #ffffff' : '1px solid #333333', color: tier.featured ? '#ffffff' : '#888888' }}>
                  {tier.cta}
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 9: FINAL CTA ─────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-40 flex flex-col md:flex-row items-center justify-between gap-12">
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.15em] mb-4" style={{ color: '#ff2424' }}>] FINAL DIRECTIVE [</div>
          <h2 className="font-display font-black text-white uppercase" style={{ fontSize: 'clamp(48px, 7vw, 88px)', letterSpacing: '-0.02em', lineHeight: 0.9 }}>
            Secure Your<br />
            <span style={{ color: '#ff2424' }}>Perimeter.</span><br />
            Now.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-4">
            <Link to="/scanner"
              className="font-mono text-[13px] tracking-[0.15em] uppercase px-10 py-5 text-white hover:bg-white hover:text-[#080808] transition-colors flex items-center gap-3"
              style={{ border: '1px solid #ffffff' }}>
              Deploy Guardian <Shield className="w-5 h-5" />
            </Link>
            <p className="font-mono text-[11px] text-center" style={{ color: '#444444' }}>
              No wallet required to start scanning.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

const FAQS = [
  { q: 'IS GUARDIAN FREE TO USE?', a: 'Yes. The Scout tier is permanently free with 5 scans per day. Upgrade to Analyst for unlimited scanning and 24/7 wallet monitoring.' },
  { q: 'DO YOU STORE MY WALLET DATA?', a: 'No wallet data is ever stored on Guardian servers. All on-chain reads are performed through public RPC nodes. Your keys never leave your wallet.' },
  { q: 'HOW ACCURATE IS THE THREAT_SCORE?', a: 'Our detection engine has a 99.2% accuracy rate across 247K+ scans. False positives are flagged and corrected via the Threat.Net community verification layer.' },
  { q: 'WHAT BLOCKCHAINS ARE SUPPORTED?', a: 'Currently Solana only. Ethereum and Base support is scheduled for Q3 2026. Community governance via $BAGS staking will determine prioritization.' },
  { q: 'HOW DO I EARN $BAGS?', a: 'Submit threat reports on Threat.Net that get verified by the community. Earn up to 5,000 $BAGS per confirmed report. Accumulated $BAGS unlock Elite tier benefits.' },
];

function FAQ() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section style={{ background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-32">
        <FadeIn>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-16" style={{ color: '#888888' }}># SYSTEM DOCUMENTATION</div>
        </FadeIn>
        <div>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ borderBottom: '1px solid #1a1a1a', ...(open === i ? { borderLeft: '3px solid #00ff41' } : {}) }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-6 text-left hover:bg-[#0f0f0f] transition-colors"
              >
                <span className="font-mono text-[13px] text-white tracking-[0.05em]">{faq.q}</span>
                <span className="font-mono text-[12px] ml-4 shrink-0" style={{ color: '#444444' }}>
                  {open === i ? '[ - ]' : '[ + ]'}
                </span>
              </button>
              {open === i && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className="px-6 pb-6"
                  style={{ background: '#0a0a0a' }}
                >
                  <p className="font-mono text-[12px] leading-[1.8]" style={{ color: '#666666' }}>{faq.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PAGE EXPORT ──────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div style={{ background: '#080808' }}>
      <Hero />
      <SocialProof />
      <ProblemSolution />
      <StatsBar />
      <Features />
      <HowItWorks />
      <Testimonials />
      <VaporizeBanner />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
