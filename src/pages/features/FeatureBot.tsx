import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

const CHANNELS = [
  { name: 'TELEGRAM_BOT',    status: 'CONNECTED', msgs: 14820, icon: '[TG]' },
  { name: 'TWITTER_MONITOR', status: 'CONNECTED', msgs: 8341,  icon: '[X]'  },
  { name: 'DISCORD_ALERTS',  status: 'STANDBY',   msgs: 3210,  icon: '[DC]' },
  { name: 'ON_CHAIN_WATCH',  status: 'CONNECTED', msgs: 41200, icon: '[◈]'  },
];

const SENT = [
  { time: '23:49', channel: 'TG', msg: '🚨 $FAKEAI — RUG IMMINENT. LP unlock in 47min. EXIT NOW.', type: 'CRITICAL' },
  { time: '23:41', channel: 'TG', msg: '⚠ $MOONX watchlist — developer wallet active. 3 transfers.', type: 'WARNING' },
  { time: '23:30', channel: 'X',  msg: '🛡 Guardian scan: $SOLCAT passes 47/47 vectors. NOMINAL.', type: 'SAFE' },
  { time: '23:15', channel: 'TG', msg: '🚨 $DEGEN9 — honeypot detected. Sell disabled. EXIT IMPOSSIBLE.', type: 'CRITICAL' },
  { time: '22:58', channel: 'DC', msg: '📊 Daily digest — 128 threats blocked. $2.1M protected.', type: 'INFO' },
];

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

export default function FeatureBot() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>06 — NETWORK DEFENSE DEPLOYMENT</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#ff2424' }}>DISPATCH.SYS // CAPABILITY 06</div>
          <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(44px, 7vw, 100px)', letterSpacing: '-0.03em' }}>
            NETWORK<br /><span className="text-white">DEFENSE</span><br /><span style={{ color: '#ff2424' }}>DEPLOYMENT</span>
          </h1>
          <p className="font-mono text-[14px] leading-[1.9] max-w-[580px] mb-16" style={{ color: '#888888' }}>
            Guardian deploys across Telegram, X, and Discord communities. Contract analysis triggers instant community alerts that protect your entire network — not just your wallet.
          </p>
        </FadeUp>

        {/* Channel status */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#888888' }}>DISPATCH_CHANNELS // STATUS</div>
        </FadeUp>
        <div className="grid md:grid-cols-4 gap-0 mb-16" style={{ border: '1px solid #1a1a1a' }}>
          {CHANNELS.map((c, i) => (
            <FadeUp key={i} delay={i * 0.06}>
              <div className="p-8" style={{ borderRight: i < 3 ? '1px solid #1a1a1a' : 'none' }}>
                <div className="font-mono text-[24px] text-white mb-4">{c.icon}</div>
                <div className="font-mono text-[11px] text-white mb-1 font-bold">{c.name}</div>
                <div className="font-mono text-[9px] mb-4" style={{ color: c.status === 'CONNECTED' ? '#00ff41' : '#888888' }}>● {c.status}</div>
                <div className="font-mono text-[18px] font-black text-white">{c.msgs.toLocaleString()}</div>
                <div className="font-mono text-[9px] tracking-[0.15em] mt-1" style={{ color: '#444444' }}>MSGS DISPATCHED</div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Message feed */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#888888' }}>RECENT_DISPATCHES</div>
        </FadeUp>
        <div className="mb-16" style={{ border: '1px solid #1a1a1a' }}>
          {SENT.map((s, i) => {
            const C = s.type === 'CRITICAL' ? '#ff2424' : s.type === 'WARNING' ? '#ffaa00' : s.type === 'SAFE' ? '#00ff41' : '#444444';
            return (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="flex items-start gap-6 px-8 py-5" style={{ borderBottom: i < SENT.length - 1 ? '1px solid #0d0d0d' : 'none' }}>
                  <span className="font-mono text-[10px] shrink-0 pt-0.5" style={{ color: '#333333' }}>{s.time}</span>
                  <span className="font-mono text-[10px] px-2 py-0.5 shrink-0" style={{ border: `1px solid #222222`, color: '#666666' }}>{s.channel}</span>
                  <p className="font-mono text-[12px] leading-[1.6] flex-1" style={{ color: '#888888' }}>{s.msg}</p>
                  <span className="font-mono text-[9px] shrink-0" style={{ color: C }}>{s.type}</span>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Big protection number */}
        <FadeUp delay={0.05}>
          <div className="grid grid-cols-3 gap-0" style={{ border: '1px solid #1a1a1a' }}>
            {[{ v: '$18.2B', l: 'PROTECTED' }, { v: '247K+', l: 'SCANS RUN' }, { v: '4,390', l: 'COMMUNITIES' }].map((s, i) => (
              <div key={i} className="p-10 text-center" style={{ borderRight: i < 2 ? '1px solid #1a1a1a' : 'none' }}>
                <div className="font-display font-black text-[48px] text-white leading-none">{s.v}</div>
                <div className="font-mono text-[10px] tracking-[0.2em] mt-2" style={{ color: '#444444' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mt-16 flex gap-4">
            <Link to="/scanner" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em] flex items-center gap-2" style={{ border: '1px solid #ffffff' }}>
              DEPLOY TO COMMUNITY <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
      <Footer />
    </div>
  );
}
