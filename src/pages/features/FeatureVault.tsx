import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

const WALLETS = [
  { addr: '7xKX...m3nP', label: 'PRIMARY', pnl: '+$12,430', status: 'SECURE', alerts: 0, age: '14D' },
  { addr: '9mZR...bk2Q', label: 'TRADING', pnl: '-$840', status: 'ALERT', alerts: 2, age: '6D' },
  { addr: '3qWP...ht8L', label: 'COLD', pnl: '+$88,200', status: 'SECURE', alerts: 0, age: '180D' },
];

const FEED = [
  { time: '23:48:11', type: 'CRITICAL', msg: 'WALLET 9mZR — Connected to flagged contract. Approvals pending.' },
  { time: '23:41:02', type: 'WARNING',  msg: 'WALLET 7xKX — New LP interaction. Pool depth -34% in 4h.' },
  { time: '23:30:55', type: 'INFO',     msg: 'WALLET 3qWP — No activity. Perimeter secure.' },
  { time: '22:57:19', type: 'CRITICAL', msg: 'WALLET 9mZR — Interacted with honeypot contract. EXIT TRIGGERED.' },
  { time: '22:10:44', type: 'INFO',     msg: 'SCAN COMPLETE — 3 wallets nominal.' },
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

function LiveTick() {
  useEffect(() => { const id = setInterval(() => {}, 1200); return () => clearInterval(id); }, []);
  return <span className="cursor-blink">|</span>;
}

export default function FeatureVault() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>02 — 24/7 WALLET SURVEILLANCE</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        {/* Header */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#00ff41' }}>VAULT.GUARD // CAPABILITY 02</div>
          <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(56px, 9vw, 120px)', letterSpacing: '-0.03em' }}>
            24/7<br /><span className="text-white">WALLET</span><br /><span style={{ color: '#00ff41' }}>SURVEILLANCE</span>
          </h1>
        </FadeUp>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-0 mt-16" style={{ border: '1px solid #1a1a1a' }}>
          {/* Live Feed */}
          <div style={{ borderRight: '1px solid #1a1a1a' }}>
            <div className="px-8 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid #1a1a1a', background: '#0d0d0d' }}>
              <span className="w-2 h-2 status-blink" style={{ background: '#00ff41' }}></span>
              <span className="font-mono text-[11px]" style={{ color: '#888888' }}>LIVE.FEED — ALL WALLETS <LiveTick /></span>
            </div>
            <div>
              {FEED.map((f, i) => (
                <FadeUp key={i} delay={i * 0.06}>
                  <div className="px-8 py-5" style={{ borderBottom: '1px solid #0d0d0d' }}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-mono text-[9px]" style={{ color: '#444444' }}>{f.time}</span>
                      <span className="font-mono text-[9px] px-2 py-0.5"
                        style={{ border: `1px solid ${f.type === 'CRITICAL' ? '#ff2424' : f.type === 'WARNING' ? '#ffaa00' : '#1a1a1a'}`,
                                 color: f.type === 'CRITICAL' ? '#ff2424' : f.type === 'WARNING' ? '#ffaa00' : '#333333' }}>
                        {f.type}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] leading-[1.7]" style={{ color: '#666666' }}>{f.msg}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Wallet cards */}
          <div>
            <div className="px-8 py-4" style={{ borderBottom: '1px solid #1a1a1a', background: '#0d0d0d' }}>
              <span className="font-mono text-[11px]" style={{ color: '#888888' }}>MONITORED_WALLETS // {WALLETS.length}</span>
            </div>
            {WALLETS.map((w, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="px-8 py-8" style={{ borderBottom: i < WALLETS.length - 1 ? '1px solid #1a1a1a' : 'none' }}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-mono text-[10px] mb-1" style={{ color: '#444444' }}>{w.label}</div>
                      <div className="font-mono text-[16px] text-white font-bold">{w.addr}</div>
                    </div>
                    <span className="font-mono text-[10px] px-3 py-1"
                      style={{ border: `1px solid ${w.status === 'SECURE' ? '#00ff41' : '#ff2424'}`,
                               color: w.status === 'SECURE' ? '#00ff41' : '#ff2424' }}>
                      {w.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-0" style={{ border: '1px solid #1a1a1a' }}>
                    {[{ k: 'P&L', v: w.pnl, c: w.pnl.startsWith('+') ? '#00ff41' : '#ff2424' }, { k: 'ALERTS', v: String(w.alerts), c: w.alerts > 0 ? '#ff2424' : '#888888' }, { k: 'AGE', v: w.age, c: '#888888' }].map((s, j) => (
                      <div key={j} className="p-4 text-center" style={{ borderRight: j < 2 ? '1px solid #1a1a1a' : 'none' }}>
                        <div className="font-mono text-[11px] mb-1" style={{ color: '#444444' }}>{s.k}</div>
                        <div className="font-mono text-[14px] font-bold" style={{ color: s.c }}>{s.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
            <div className="px-8 py-6" style={{ borderTop: '1px solid #1a1a1a' }}>
              <Link to="/dashboard" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
                OPEN VAULT.GUARD DASHBOARD <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <FadeUp delay={0.1}>
          <div className="mt-20">
            <p className="font-mono text-[13px] leading-[1.9] max-w-[580px] mb-8" style={{ color: '#888888' }}>
              Guardian monitors every wallet you add — continuously. Real-time alerts dispatched via Telegram the moment a threat vector is triggered. No polling. No delays.
            </p>
            <div className="flex gap-4">
              <Link to="/dashboard" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em] flex items-center gap-2" style={{ border: '1px solid #ffffff' }}>
                ACCESS VAULT <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
      <Footer />
    </div>
  );
}
