import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

// ── Types ─────────────────────────────────────────────────────────────────────

type FeedItem = {
  id: number; type: 'CRIT' | 'WARN'; age: string; token: string; vector: string;
  by: string; tier: string; verif: string; bags: string | null; confirmed: boolean;
  verifiedCount: number; disputeCount: number;
};

// ── Initial Data ──────────────────────────────────────────────────────────────

const INIT_FEED: FeedItem[] = [
  { id: 1, type: 'CRIT', age: '2M AGO',  token: '$SCAMTOKEN',  vector: 'RUG_PULL_VECTOR',          by: '@guardian_eli',  tier: 'ELITE_OPERATOR', verif: '12/5', bags: '1,755',  confirmed: true,  verifiedCount: 12, disputeCount: 0 },
  { id: 2, type: 'CRIT', age: '8M AGO',  token: '$HONEYCOIN',  vector: 'HONEYPOT_DETECTED',        by: '@operator_9qR2', tier: 'ANALYST',        verif: '5/5',  bags: '890',    confirmed: true,  verifiedCount: 5,  disputeCount: 1 },
  { id: 3, type: 'WARN', age: '22M AGO', token: '$MOONSHOT2',  vector: 'MINT_AUTHORITY_RETENTION', by: '@operator_mN3P', tier: 'ANALYST',        verif: '3/5',  bags: null,     confirmed: false, verifiedCount: 3,  disputeCount: 0 },
  { id: 4, type: 'WARN', age: '1H AGO',  token: '$PUMP420',    vector: 'LIQUIDITY_DRAIN_RISK',     by: '@operator_7xKX', tier: 'SCOUT',          verif: '1/5',  bags: null,     confirmed: false, verifiedCount: 1,  disputeCount: 2 },
];

const LEADERBOARD = [
  { rank: 1, handle: '@guardian_eli',  tier: 'ELITE_OPERATOR', reports: 94, accuracy: '97%', bags: '42,000', delta: '+3 TODAY' },
  { rank: 2, handle: '@operator_9qR2', tier: 'ELITE_OPERATOR', reports: 71, accuracy: '89%', bags: '28,400', delta: '+1 TODAY' },
  { rank: 3, handle: '@operator_mN3P', tier: 'ANALYST',        reports: 47, accuracy: '82%', bags: '14,100', delta: '— TODAY'  },
  { rank: 4, handle: '@operator_7xKX', tier: 'ANALYST',        reports: 23, accuracy: '78%', bags: '6,900',  delta: '— TODAY'  },
  { rank: 5, handle: '@operator_pK8L', tier: 'ANALYST',        reports: 19, accuracy: '74%', bags: '4,200',  delta: '— TODAY'  },
  { rank: 6, handle: '@operator_3mQz', tier: 'SCOUT',          reports: 8,  accuracy: '62%', bags: '1,100',  delta: '— TODAY'  },
];

function typeColor(t: string) { return t === 'CRIT' ? '#ff2424' : '#ffaa00'; }

// ── Confirmation toast ────────────────────────────────────────────────────────

function Toast({ msg, color }: { msg: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
      className="fixed bottom-6 right-6 z-50 font-mono text-[11px] px-5 py-3"
      style={{ border: `1px solid ${color}`, color, background: '#0f0f0f' }}
    >
      {msg}
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function ThreatNet() {
  const navigate = useNavigate();
  const [feed, setFeed] = useState<FeedItem[]>(INIT_FEED);
  const [form, setForm] = useState({ contract: '', type: 'HONEYPOT', description: '' });
  const [submitted, setSubmitted] = useState(false);
  const [votedIds, setVotedIds] = useState<number[]>([]);
  const [toast, setToast] = useState<{ msg: string; color: string } | null>(null);
  const [myBags, setMyBags] = useState(2400);
  const [myReports, setMyReports] = useState(47);
  const [liveCount, setLiveCount] = useState(4);

  // Simulate a new live report every 20s
  useEffect(() => {
    const id = setInterval(() => {
      const newItem: FeedItem = {
        id: Date.now(),
        type: Math.random() > 0.5 ? 'CRIT' : 'WARN',
        age: 'JUST NOW',
        token: `$TOKEN${Math.floor(Math.random() * 9999)}`,
        vector: ['RUG_PULL_VECTOR', 'HONEYPOT_DETECTED', 'MINT_AUTH_ACTIVE', 'LIQ_DRAIN'][Math.floor(Math.random() * 4)],
        by: `@operator_${Math.random().toString(36).slice(2, 6)}`,
        tier: 'SCOUT',
        verif: '0/5',
        bags: null,
        confirmed: false,
        verifiedCount: 0,
        disputeCount: 0,
      };
      setFeed(f => [newItem, ...f.slice(0, 6)]);
      setLiveCount(c => c + 1);
    }, 20000);
    return () => clearInterval(id);
  }, []);

  const showToast = (msg: string, color: string) => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2500);
  };

  const vote = (id: number, type: 'verify' | 'dispute') => {
    if (votedIds.includes(id)) { showToast('ALREADY_VOTED on this report', '#ffaa00'); return; }
    setVotedIds(v => [...v, id]);
    setFeed(f => f.map(item => item.id !== id ? item : {
      ...item,
      verifiedCount: type === 'verify' ? item.verifiedCount + 1 : item.verifiedCount,
      disputeCount:  type === 'dispute' ? item.disputeCount + 1  : item.disputeCount,
    }));
    if (type === 'verify') {
      setMyBags(b => b + 50);
      showToast('+50 $BAGS — VERIFICATION LOGGED', '#00ff41');
    } else {
      showToast('DISPUTE RECORDED', '#ff2424');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contract.trim() || !form.description.trim()) return;
    const newItem: FeedItem = {
      id: Date.now(),
      type: 'WARN',
      age: 'JUST NOW',
      token: form.contract.slice(0, 8) + '...',
      vector: form.type,
      by: '@you',
      tier: 'ANALYST',
      verif: '0/5',
      bags: null,
      confirmed: false,
      verifiedCount: 0,
      disputeCount: 0,
    };
    setFeed(f => [newItem, ...f]);
    setMyReports(r => r + 1);
    setMyBags(b => b + 100);
    setSubmitted(true);
    setForm({ contract: '', type: 'HONEYPOT', description: '' });
    showToast('+100 $BAGS — REPORT SUBMITTED', '#00ff41');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>

      {/* Header */}
      <div className="px-8 md:px-16 pt-24 pb-8" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] mb-1" style={{ color: '#888888' }}>THREAT.NET — COLLECTIVE INTELLIGENCE NETWORK</div>
            <div className="flex items-center gap-2 font-mono text-[10px]" style={{ color: '#444444' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#00ff41', display: 'inline-block', animation: 'status-pulse 1.5s ease infinite' }} />
              LIVE_FEED: {liveCount} REPORTS THIS SESSION
            </div>
          </div>
          <button onClick={() => navigate('/dashboard')}
            className="font-mono text-[11px] px-4 py-2 transition-colors hover:bg-white hover:text-[#080808]"
            style={{ border: '1px solid #333333', color: '#888888' }}>
            [ VAULT.LOGS →]
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        {[
          { label: 'REPORTS_SUBMITTED', val: String(myReports) },
          { label: 'VERIFIED_COUNT',    val: '38' },
          { label: 'ACCURACY_RATE',     val: '81%' },
          { label: '$BAGS_EARNED',      val: myBags.toLocaleString() },
        ].map((s, i) => (
          <div key={i} className="px-8 py-6" style={{ borderRight: i < 3 ? '1px solid #1a1a1a' : 'none', background: '#0f0f0f' }}>
            <div className="font-mono text-[10px] mb-1" style={{ color: '#444444' }}>{s.label}:</div>
            <div className="font-mono text-[22px] font-bold text-white">{s.val}</div>
          </div>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-16 grid md:grid-cols-3 gap-8">

        {/* Submit form */}
        <div className="md:col-span-1 self-start" style={{ border: '1px solid #1a1a1a', background: '#0f0f0f', padding: '32px' }}>
          <div className="font-mono text-[12px] mb-6" style={{ color: '#00ff41' }}>&gt;_ SUBMIT_THREAT_REPORT</div>

          <AnimatePresence>
            {submitted && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="mb-6 p-4 font-mono text-[11px]"
                style={{ border: '1px solid #00ff41', color: '#00ff41', borderLeft: '3px solid #00ff41' }}>
                REPORT TRANSMITTED. PENDING COMMUNITY VERIFICATION.<br />
                ESTIMATED REWARD: UP TO 5,000 $BAGS.
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5 font-mono text-[11px]">
            <div>
              <div className="mb-2" style={{ color: '#444444' }}>TARGET_CONTRACT:</div>
              <input type="text" value={form.contract} onChange={e => setForm(f => ({ ...f, contract: e.target.value }))} required
                placeholder="0x..." className="w-full bg-transparent text-white focus:outline-none pb-2 placeholder-[#333333]"
                style={{ borderBottom: '1px solid #333333', caretColor: '#00ff41' }} />
            </div>
            <div>
              <div className="mb-2" style={{ color: '#444444' }}>VECTOR_TYPE:</div>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full bg-[#141414] text-white focus:outline-none p-2 font-mono text-[11px]"
                style={{ border: '1px solid #333333' }}>
                {['HONEYPOT', 'RUG_PULL', 'MINT_AUTHORITY', 'LIQUIDITY_DRAIN', 'FAKE_RENOUNCE', 'DEV_WALLET', 'OTHER'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="mb-2" style={{ color: '#444444' }}>THREAT_DESCRIPTION:</div>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required
                placeholder="Describe the threat vector..." rows={4}
                className="w-full bg-transparent text-white focus:outline-none resize-none placeholder-[#333333] text-[11px] leading-[1.7]"
                style={{ borderBottom: '1px solid #333333', caretColor: '#00ff41' }} />
            </div>
            <button type="submit"
              className="w-full py-4 font-mono text-[11px] tracking-[0.08em] hover:bg-[#00ff41] hover:text-[#080808] transition-colors"
              style={{ border: '1px solid #00ff41', color: '#00ff41' }}>
              [ TRANSMIT_REPORT ] — EARN UP TO 5,000 $BAGS
            </button>
          </form>

          {/* Quick scan link */}
          <div className="mt-6 pt-6" style={{ borderTop: '1px solid #1a1a1a' }}>
            <button onClick={() => navigate('/scanner')}
              className="w-full py-3 font-mono text-[11px] tracking-[0.08em] hover:bg-white hover:text-[#080808] transition-colors"
              style={{ border: '1px solid #333333', color: '#888888' }}>
              [ SCANNER.EXE → ANALYZE CONTRACT ]
            </button>
          </div>
        </div>

        {/* Feed + Leaderboard */}
        <div className="md:col-span-2 space-y-8">

          {/* Live Feed */}
          <div style={{ border: '1px solid #1a1a1a' }}>
            <div className="px-6 py-4 font-mono text-[11px] flex items-center justify-between"
              style={{ borderBottom: '1px solid #1a1a1a', color: '#888888', background: '#0f0f0f' }}>
              <span className="flex items-center gap-2">
                THREAT.NET // LIVE_FEED — UPDATING
                <span className="cursor-blink" style={{ color: '#00ff41' }}>|</span>
              </span>
              <span className="text-[10px]" style={{ color: '#444444' }}>{feed.length} REPORTS</span>
            </div>
            <AnimatePresence>
              {feed.map(item => (
                <motion.div key={item.id}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.2 }}
                  className="p-6" style={{ borderBottom: '1px solid #141414' }}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="font-mono text-[11px] flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span style={{ color: typeColor(item.type) }}>[{item.type}]</span>
                      <span style={{ color: '#444444' }}>{item.age}</span>
                      <span className="text-white font-bold">{item.token}</span>
                      <span style={{ color: '#666666' }}>— {item.vector}</span>
                    </div>
                    {item.confirmed && <span className="font-mono text-[10px] shrink-0" style={{ color: '#00ff41' }}>CONFIRMED ✓</span>}
                  </div>
                  <div className="font-mono text-[10px] mb-3 flex flex-wrap gap-3" style={{ color: '#444444' }}>
                    <span>By: <span style={{ color: '#888888' }}>{item.by}</span></span>
                    <span>[{item.tier}]</span>
                    <span>Verif: <span style={{ color: '#888888' }}>{item.verifiedCount}/5 required</span></span>
                    {item.bags && <span style={{ color: '#00ff41' }}>Reporter earned: {item.bags} $BAGS</span>}
                  </div>
                  {/* Verification progress bar */}
                  <div className="mb-3">
                    <div className="h-0.5 w-full" style={{ background: '#1a1a1a' }}>
                      <div className="h-full transition-all" style={{ width: `${Math.min(100, (item.verifiedCount / 5) * 100)}%`, background: item.confirmed ? '#00ff41' : '#ffaa00' }} />
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={() => vote(item.id, 'verify')}
                      disabled={votedIds.includes(item.id)}
                      className="font-mono text-[10px] px-3 py-1.5 transition-colors disabled:opacity-40"
                      style={{ border: `1px solid ${votedIds.includes(item.id) ? '#00ff41' : '#333333'}`, color: votedIds.includes(item.id) ? '#00ff41' : '#888888' }}
                      onMouseEnter={e => { if (!votedIds.includes(item.id)) { (e.currentTarget as HTMLElement).style.background = '#00ff41'; (e.currentTarget as HTMLElement).style.color = '#080808'; } }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = votedIds.includes(item.id) ? '#00ff41' : '#888888'; }}>
                      [ VERIFIED ] {item.verifiedCount > 0 && `(${item.verifiedCount})`}
                    </button>
                    <button onClick={() => vote(item.id, 'dispute')}
                      disabled={votedIds.includes(item.id)}
                      className="font-mono text-[10px] px-3 py-1.5 transition-colors disabled:opacity-40"
                      style={{ border: '1px solid #333333', color: '#888888' }}
                      onMouseEnter={e => { if (!votedIds.includes(item.id)) { (e.currentTarget as HTMLElement).style.background = '#ff2424'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; } }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#888888'; }}>
                      [ DISPUTE ] {item.disputeCount > 0 && `(${item.disputeCount})`}
                    </button>
                    <button onClick={() => navigate(`/scanner`)}
                      className="font-mono text-[10px] px-3 py-1.5 transition-colors"
                      style={{ border: '1px solid #333333', color: '#666666' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#666666'; }}>
                      [ SCAN_CONTRACT ]
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Leaderboard */}
          <div style={{ border: '1px solid #1a1a1a' }}>
            <div className="px-6 py-4 font-mono text-[11px]" style={{ borderBottom: '1px solid #1a1a1a', color: '#888888', background: '#0f0f0f' }}>
              OPERATOR_LEADERBOARD // TOP_ANALYSTS
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a' }}>
                  {['RANK', 'OPERATOR', 'TIER', 'REPORTS', 'ACCURACY', '$BAGS', 'TODAY'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-mono text-[10px] tracking-[0.1em]" style={{ color: '#444444' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEADERBOARD.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #141414' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                    <td className="px-4 py-4 font-mono text-[13px] font-bold" style={{ color: i === 0 ? '#ffaa00' : i < 3 ? '#888888' : '#444444' }}>#{row.rank}</td>
                    <td className="px-4 py-4 font-mono text-[11px] text-white">{row.handle}</td>
                    <td className="px-4 py-4 font-mono text-[10px]" style={{ color: '#4488ff' }}>[{row.tier}]</td>
                    <td className="px-4 py-4 font-mono text-[11px]" style={{ color: '#888888' }}>{row.reports}</td>
                    <td className="px-4 py-4 font-mono text-[11px]" style={{ color: '#00ff41' }}>{row.accuracy}</td>
                    <td className="px-4 py-4 font-mono text-[11px] text-white">{row.bags}</td>
                    <td className="px-4 py-4 font-mono text-[10px]" style={{ color: '#444444' }}>{row.delta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>{toast && <Toast msg={toast.msg} color={toast.color} />}</AnimatePresence>
      <Footer />
    </div>
  );
}
