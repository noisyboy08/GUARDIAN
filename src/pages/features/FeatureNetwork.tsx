import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

const REPORTS = [
  { rank: 1, handle: 'SIGMAHUNT_44', reports: 142, confirmed: 138, earnings: '$4,820', tier: 'ELITE' },
  { rank: 2, handle: 'VAULT_RECON', reports: 98, confirmed: 91, earnings: '$3,100', tier: 'SENIOR' },
  { rank: 3, handle: 'W3B_GHOST', reports: 77, confirmed: 70, earnings: '$2,400', tier: 'SENIOR' },
  { rank: 4, handle: 'NULLPTR_X', reports: 55, confirmed: 49, earnings: '$1,700', tier: 'FIELD' },
  { rank: 5, handle: 'ANON_7291', reports: 31, confirmed: 28, earnings: '$920',   tier: 'FIELD' },
];

const FEED = [
  { token: '$FAKEAI', ca: '4xBQ...m2nP', type: 'HONEYPOT', sev: 'CRITICAL', votes: 47, mins: 2 },
  { token: '$MOONX',  ca: '9mRW...bk2Q', type: 'RUG_SETUP',   sev: 'CRITICAL', votes: 33, mins: 8 },
  { token: '$SOLCAT', ca: '3qVP...ht8L', type: 'HIGH_LP_CONC', sev: 'WARNING',  votes: 21, mins: 15 },
  { token: '$DEGEN9', ca: '8kLP...xz3W', type: 'DEV_WALLET',   sev: 'WARNING',  votes: 14, mins: 31 },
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

const TIER_COLORS: Record<string, string> = { ELITE: '#ffaa00', SENIOR: '#4488ff', FIELD: '#888888' };

export default function FeatureNetwork() {
  const [votes, setVotes] = useState(FEED.map(f => f.votes));

  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <div className="px-8 md:px-16 py-5 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="font-mono text-[11px] flex items-center gap-2 hover:text-white transition-colors" style={{ color: '#444444' }}>
          <ArrowLeft className="w-3.5 h-3.5" /> BACK
        </Link>
        <span style={{ color: '#1a1a1a' }}>/</span>
        <span className="font-mono text-[11px]" style={{ color: '#888888' }}>04 — COLLECTIVE INTELLIGENCE NETWORK</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24">
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.25em] mb-4" style={{ color: '#ffaa00' }}>THREAT.NET // CAPABILITY 04</div>
          <h1 className="font-display font-black uppercase leading-[0.88] mb-8" style={{ fontSize: 'clamp(44px, 7vw, 100px)', letterSpacing: '-0.03em' }}>
            COLLECTIVE<br /><span className="text-white">INTELLIGENCE</span><br /><span style={{ color: '#ffaa00' }}>NETWORK</span>
          </h1>
          <p className="font-mono text-[14px] leading-[1.9] max-w-[580px] mb-16" style={{ color: '#888888' }}>
            Community analysts identify and submit threats before they execute. The network verifies, votes, and rewards. Every confirmed report earns $BAGS. Collective defense, decentralised.
          </p>
        </FadeUp>

        {/* Live threat submissions */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#888888' }}>LIVE_SUBMISSIONS // PAST 60 MIN</div>
        </FadeUp>
        <div className="mb-16" style={{ border: '1px solid #1a1a1a' }}>
          <div className="grid grid-cols-5 px-8 py-3" style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}>
            {['TOKEN', 'CONTRACT', 'TYPE', 'SEV', 'VOTES'].map(h => (
              <span key={h} className="font-mono text-[9px] tracking-[0.2em]" style={{ color: '#444444' }}>{h}</span>
            ))}
          </div>
          {FEED.map((f, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <div className="grid grid-cols-5 items-center px-8 py-5"
                style={{ borderBottom: i < FEED.length - 1 ? '1px solid #0d0d0d' : 'none' }}>
                <span className="font-mono text-[12px] text-white font-bold">{f.token}</span>
                <span className="font-mono text-[11px]" style={{ color: '#555555' }}>{f.ca}</span>
                <span className="font-mono text-[10px]" style={{ color: '#888888' }}>{f.type}</span>
                <span className="font-mono text-[10px]" style={{ color: f.sev === 'CRITICAL' ? '#ff2424' : '#ffaa00' }}>{f.sev}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] font-bold text-white">{votes[i]}</span>
                  <button onClick={() => setVotes(v => v.map((x, j) => j === i ? x + 1 : x))}
                    className="font-mono text-[10px] px-3 py-1 transition-colors"
                    style={{ border: '1px solid #1a1a1a', color: '#444444' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#ffaa00'; (e.currentTarget as HTMLElement).style.color = '#ffaa00'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#1a1a1a'; (e.currentTarget as HTMLElement).style.color = '#444444'; }}>
                    ▲
                  </button>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Leaderboard */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.2em] mb-4" style={{ color: '#888888' }}>ANALYST_LEADERBOARD</div>
        </FadeUp>
        <div style={{ border: '1px solid #1a1a1a' }}>
          {REPORTS.map((r, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <div className="flex items-center gap-6 px-8 py-5"
                style={{ borderBottom: i < REPORTS.length - 1 ? '1px solid #0d0d0d' : 'none' }}>
                <span className="font-mono text-[18px] font-black w-10 shrink-0" style={{ color: i === 0 ? '#ffaa00' : '#333333' }}>{String(r.rank).padStart(2, '0')}</span>
                <div className="flex-1">
                  <div className="font-mono text-[13px] text-white font-bold">{r.handle}</div>
                  <div className="font-mono text-[10px] mt-0.5" style={{ color: '#444444' }}>{r.confirmed}/{r.reports} CONFIRMED</div>
                </div>
                <div className="font-mono text-[13px]" style={{ color: '#00ff41' }}>{r.earnings}</div>
                <span className="font-mono text-[9px] px-3 py-1" style={{ border: `1px solid ${TIER_COLORS[r.tier]}`, color: TIER_COLORS[r.tier] }}>{r.tier}</span>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.1}>
          <div className="mt-16 flex gap-4">
            <Link to="/network" className="font-mono text-[12px] px-8 py-4 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em] flex items-center gap-2" style={{ border: '1px solid #ffffff' }}>
              JOIN THREAT.NET <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
      <Footer />
    </div>
  );
}
