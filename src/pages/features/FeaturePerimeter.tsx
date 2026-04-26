import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

const LAYERS = [
  { id: 'L-1', name: 'DEX_UI_OVERLAY', desc: 'Injects threat badges directly into Raydium and Jupiter trading interfaces.', status: 'ACTIVE', latency: '0ms' },
  { id: 'L-2', name: 'PRE_SWAP_INTERCEPT', desc: 'Intercepts swap confirmations and runs an instant 8-vector pre-check.', status: 'ACTIVE', latency: '180ms' },
  { id: 'L-3', name: 'APPROVAL_SCANNER', desc: 'Monitors all token approval events and flags unlimited approvals.', status: 'ACTIVE', latency: '0ms' },
  { id: 'L-4', name: 'WALLET_DRAIN_DETECT', desc: 'Signature analysis identifies drain patterns before tx confirmation.', status: 'ACTIVE', latency: '220ms' },
  { id: 'L-5', name: 'PHISHING_DOMAIN_BLOCK', desc: 'Blocks known phishing domains at DNS level. 14,800+ blocked.', status: 'ACTIVE', latency: '0ms' },
  { id: 'L-6', name: 'TX_SIMULATION', desc: 'Simulates every transaction in a sandboxed environment before signing.', status: 'BETA', latency: '400ms' },
];

const BLOCKED_TODAY = [
  { type: 'DRAIN_ATTEMPT', count: 847, delta: '+12%' },
  { type: 'PHISHING_DOMAIN', count: 3201, delta: '+4%' },
  { type: 'MALICIOUS_APPROVAL', count: 214, delta: '-7%' },
  { type: 'RUG_SWAP_BLOCK', count: 128, delta: '+31%' },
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

export default function FeaturePerimeter() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>05 — PERIMETER DEFENSE LAYER</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        <div className="grid md:grid-cols-2 gap-24 items-start">
          {/* Left */}
          <div>
            <FadeUp>
              <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#00ff41' }}>PERIMETER.SHIELD // CAPABILITY 05</div>
              <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(48px, 7vw, 96px)', letterSpacing: '-0.03em' }}>
                PERIMETER<br /><span className="text-white">DEFENSE</span><br /><span style={{ color: '#00ff41' }}>LAYER</span>
              </h1>
              <p className="font-mono text-[13px] leading-[1.9] mb-12" style={{ color: '#888888' }}>
                Guardian deploys across all DEX interfaces. Zero data transmitted to external servers. All threat assessments run locally. Your keys never leave your device.
              </p>
            </FadeUp>

            {/* Layer list */}
            <div style={{ border: '1px solid #1a1a1a' }}>
              {LAYERS.map((l, i) => (
                <FadeUp key={i} delay={i * 0.05}>
                  <div className="px-6 py-5" style={{ borderBottom: i < LAYERS.length - 1 ? '1px solid #0d0d0d' : 'none' }}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[11px] text-white font-bold">{l.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[9px]" style={{ color: '#444444' }}>{l.latency}</span>
                        <span className="font-mono text-[9px] px-2 py-0.5"
                          style={{ border: `1px solid ${l.status === 'ACTIVE' ? '#00ff41' : '#ffaa00'}`, color: l.status === 'ACTIVE' ? '#00ff41' : '#ffaa00' }}>
                          {l.status}
                        </span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] leading-[1.6]" style={{ color: '#555555' }}>{l.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Right: Live blocked stats */}
          <FadeUp delay={0.12}>
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] mb-6" style={{ color: '#888888' }}>BLOCKED_TODAY // NETWORK-WIDE</div>
              <div className="grid grid-cols-2 gap-0" style={{ border: '1px solid #1a1a1a' }}>
                {BLOCKED_TODAY.map((b, i) => (
                  <div key={i} className="p-8"
                    style={{
                      borderRight: i % 2 === 0 ? '1px solid #1a1a1a' : 'none',
                      borderBottom: i < 2 ? '1px solid #1a1a1a' : 'none',
                    }}>
                    <div className="font-display font-black text-[40px] text-white leading-none mb-1">{b.count.toLocaleString()}</div>
                    <div className="font-mono text-[9px] tracking-[0.15em] mb-3" style={{ color: '#444444' }}>{b.type}</div>
                    <div className="font-mono text-[11px]" style={{ color: b.delta.startsWith('+') ? '#ff2424' : '#00ff41' }}>{b.delta} vs yesterday</div>
                  </div>
                ))}
              </div>

              {/* Extension mockup */}
              <div className="mt-12" style={{ border: '1px solid #1a1a1a' }}>
                <div className="px-5 py-3 flex items-center justify-between" style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}>
                  <span className="font-mono text-[10px]" style={{ color: '#888888' }}>⚡ GUARDIAN — PERIMETER ACTIVE</span>
                  <span className="font-mono text-[10px]" style={{ color: '#00ff41' }}>●  SHIELD ON</span>
                </div>
                <div className="p-6 font-mono text-[11px]" style={{ color: '#555555' }}>
                  {['PRE_SWAP_SCAN........ENABLED', 'APPROVAL_GUARD......ENABLED', 'DRAIN_DETECT........ENABLED', 'PHISHING_BLOCK......ENABLED', 'TX_SIMULATION.......BETA'].map((row, i) => (
                    <div key={i} className="flex justify-between py-2" style={{ borderBottom: i < 4 ? '1px solid #0d0d0d' : 'none' }}>
                      <span>{row.split('....')[0]}</span>
                      <span style={{ color: row.includes('BETA') ? '#ffaa00' : '#00ff41' }}>{'....' + row.split('....').slice(1).join('....')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <Link to="/scanner" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em] flex items-center gap-2" style={{ border: '1px solid #ffffff' }}>
                  ACTIVATE SHIELD <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
      <Footer />
    </div>
  );
}
