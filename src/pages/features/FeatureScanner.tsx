import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

const VECTORS = [
  { id: 'V-001', name: 'MINT_AUTHORITY', desc: 'Checks if the developer can mint unlimited new tokens at will, diluting holder value.', pass: false, sev: 'CRITICAL', time: '0.8s' },
  { id: 'V-002', name: 'HOLDER_CONCENTRATION', desc: 'Measures what % of supply is held by top wallets. Above 80% is coordinated dump risk.', pass: false, sev: 'CRITICAL', time: '1.2s' },
  { id: 'V-003', name: 'LIQUIDITY_LOCK', desc: 'Verifies liquidity is locked and for how long. Unlocked LP = immediate rug vector.', pass: false, sev: 'CRITICAL', time: '0.6s' },
  { id: 'V-004', name: 'DEV_WALLET_ACTIVITY', desc: 'Monitors deployer wallet transfers in last 24h. High activity signals distribution.', pass: false, sev: 'WARNING', time: '1.4s' },
  { id: 'V-005', name: 'SOCIAL_VERIFICATION', desc: 'Cross-checks token with on-chain social metadata. Missing or fake socials = red flag.', pass: false, sev: 'WARNING', time: '2.1s' },
  { id: 'V-006', name: 'HONEYPOT_SIMULATION', desc: 'Simulates a sell transaction. If it fails, the contract traps your funds.', pass: true, sev: 'PASS', time: '1.8s' },
  { id: 'V-007', name: 'FREEZE_AUTHORITY', desc: 'Checks if the developer can freeze token accounts, locking your funds permanently.', pass: true, sev: 'PASS', time: '0.4s' },
  { id: 'V-008', name: 'OWNERSHIP_RENOUNCE', desc: 'Verifies the upgrade authority has been burned, removing developer control.', pass: true, sev: 'PASS', time: '0.3s' },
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

export default function FeatureScanner() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      {/* Back nav */}
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>01 — INSTANT CONTRACT ANALYSIS</span>
      </div>

      {/* Hero */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#ff2424' }}>THREAT_SCANNER.EXE // CAPABILITY 01</div>
          <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(56px, 9vw, 120px)', letterSpacing: '-0.03em' }}>
            INSTANT<br /><span className="text-white">CONTRACT</span><br /><span style={{ color: '#ff2424' }}>ANALYSIS</span>
          </h1>
          <p className="font-mono text-[14px] leading-[1.9] max-w-[540px]" style={{ color: '#888888' }}>
            47 independent threat vectors assessed in under 10 seconds. Liquidity, ownership, holder distribution, honeypot simulation, social verification — all of it, machine-speed.
          </p>
        </FadeUp>

        {/* Stats row */}
        <div className="grid grid-cols-3 mt-20 mb-20" style={{ border: '1px solid #1a1a1a' }}>
          {[{ v: '47', l: 'VECTORS CHECKED' }, { v: '<10s', l: 'ANALYSIS TIME' }, { v: '99.2%', l: 'ACCURACY RATE' }].map((s, i) => (
            <FadeUp key={i} delay={i * 0.07}>
              <div className="p-8 text-center" style={{ borderRight: i < 2 ? '1px solid #1a1a1a' : 'none' }}>
                <div className="font-display font-black text-[52px] text-white leading-none">{s.v}</div>
                <div className="font-mono text-[10px] tracking-[0.2em] mt-2" style={{ color: '#444444' }}>{s.l}</div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Vector list */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-6" style={{ color: '#888888' }}>VECTOR_BREAKDOWN // {VECTORS.length} CHECKS</div>
        </FadeUp>
        <div style={{ border: '1px solid #1a1a1a' }}>
          {VECTORS.map((v, i) => (
            <FadeUp key={i} delay={i * 0.04}>
              <div className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}
                style={{ borderBottom: i < VECTORS.length - 1 ? '1px solid #1a1a1a' : 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <div className="flex items-center gap-6 px-8 py-5">
                  <span className="font-mono text-[11px] w-16 shrink-0" style={{ color: '#333333' }}>{v.id}</span>
                  <span className="font-mono text-[12px] font-bold text-white flex-1">{v.name}</span>
                  <span className="font-mono text-[10px] w-20 text-right shrink-0" style={{ color: '#444444' }}>{v.time}</span>
                  <span className="font-mono text-[10px] px-3 py-1 shrink-0"
                    style={{ border: `1px solid ${v.pass ? '#00ff41' : v.sev === 'CRITICAL' ? '#ff2424' : '#ffaa00'}`, color: v.pass ? '#00ff41' : v.sev === 'CRITICAL' ? '#ff2424' : '#ffaa00' }}>
                    {v.pass ? 'PASS' : v.sev}
                  </span>
                </div>
                {active === i && (
                  <div className="px-8 py-5 font-mono text-[12px] leading-[1.8]" style={{ borderTop: '1px solid #1a1a1a', color: '#666666', background: '#0a0a0a' }}>
                    {v.desc}
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA */}
        <FadeUp delay={0.1}>
          <div className="mt-20 flex items-center gap-6">
            <Link to="/scanner" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors flex items-center gap-2 tracking-[0.15em]"
              style={{ border: '1px solid #ffffff' }}>
              DEPLOY SCANNER <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/" className="font-mono text-[12px]" style={{ color: '#444444' }}>← All capabilities</Link>
          </div>
        </FadeUp>
      </div>
      <Footer />
    </div>
  );
}
