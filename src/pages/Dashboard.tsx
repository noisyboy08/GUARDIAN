import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { motion, AnimatePresence } from 'framer-motion';
import { Search, Shield, Bell, Settings, BarChart3, Users, FileText, Zap } from 'lucide-react';


// ── Types ────────────────────────────────────────────────────────────────────

type ViewId = 'dashboard' | 'scanner' | 'vault' | 'leaderboard' | 'reports' | 'config';

type AlertItem = { id: number; type: 'CRIT' | 'WARN' | 'INFO'; age: string; title: string; body: string; actions: string[] };

// ── Constants ────────────────────────────────────────────────────────────────

const SIDEBAR_NAV = [
  { id: 'dashboard' as ViewId, label: 'DASHBOARD',    Icon: BarChart3 },
  { id: 'scanner'   as ViewId, label: 'SCANNER.EXE',  Icon: Search },
  { id: 'vault'     as ViewId, label: 'VAULT.GUARD',  Icon: Shield },
  { id: 'leaderboard' as ViewId, label: 'LEADERBOARD', Icon: Users },
  { id: 'reports'   as ViewId, label: 'REPORTS',       Icon: FileText },
  { id: 'config'    as ViewId, label: 'CONFIG.SYS',   Icon: Settings },
];

const INIT_PORTFOLIO = [
  { token: 'SOL',       value: 2400, score: 95, label: 'SAFE',     delta: 0,   status: 'NOMINAL',    blink: false },
  { token: '$BONK',     value: 340,  score: 78, label: 'STABLE',   delta: -2,  status: 'MONITORING', blink: false },
  { token: '$TOKEN1',   value: 890,  score: 61, label: 'CAUTION',  delta: -15, status: '⚠ WATCH',    blink: false },
  { token: '$FAKECOIN', value: 120,  score: 23, label: 'CRITICAL', delta: -38, status: '!! EXIT NOW', blink: true  },
];

const INIT_ALERTS: AlertItem[] = [
  { id: 1, type: 'CRIT', age: '2M AGO',   title: '$FAKECOIN — DEV_WALLET ACTIVE',  body: 'Developer transferred 2M tokens. PROB EXIT: 94.7%', actions: ['EXECUTE_EXIT', 'DISMISS'] },
  { id: 2, type: 'WARN', age: '15M AGO',  title: '$TOKEN1 SCORE DECLINED -15',     body: 'Whale wallet activity detected overnight.',         actions: ['INVESTIGATE', 'DISMISS'] },
  { id: 3, type: 'INFO', age: '1H AGO',   title: '$BAGS_REWARD RECEIVED',          body: 'Report #4471 confirmed. +340 $BAGS earned.',        actions: [] },
];

const LEADERBOARD_DATA = [
  { rank: 1, handle: '@guardian_eli',  tier: 'ELITE_OPERATOR', reports: 94,  accuracy: '97%', bags: '42,000' },
  { rank: 2, handle: '@operator_9qR2', tier: 'ELITE_OPERATOR', reports: 71,  accuracy: '89%', bags: '28,400' },
  { rank: 3, handle: '@operator_mN3P', tier: 'ANALYST',        reports: 47,  accuracy: '82%', bags: '14,100' },
  { rank: 4, handle: '@operator_7xKX', tier: 'ANALYST',        reports: 23,  accuracy: '78%', bags: '6,900' },
  { rank: 5, handle: '@operator_pK8L', tier: 'ANALYST',        reports: 19,  accuracy: '74%', bags: '4,200' },
  { rank: 6, handle: '@operator_3mQz', tier: 'SCOUT',          reports: 8,   accuracy: '62%', bags: '1,100' },
];



function scoreColor(s: number) {
  if (s >= 75) return '#00ff41';
  if (s >= 50) return '#ffaa00';
  if (s >= 25) return '#ff8800';
  return '#ff2424';
}

function alertTypeColor(t: string) {
  if (t === 'CRIT') return '#ff2424';
  if (t === 'WARN') return '#ffaa00';
  return '#4488ff';
}

// ── Live Clock ───────────────────────────────────────────────────────────────

function LiveClock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return <span>{t.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })} UTC</span>;
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

function Sidebar({ active, setActive }: { active: ViewId; setActive: (v: ViewId) => void }) {
  const navigate = useNavigate();
  return (
    <aside style={{ width: 220, background: '#0a0a0a', borderRight: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column', position: 'sticky', top: 48, height: 'calc(100vh - 48px)', flexShrink: 0 }}>
      <div className="px-6 py-5" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div className="font-mono text-[12px] text-[#888888] mb-1">GUARDIAN // BUREAU</div>
        <div className="font-mono text-[10px] flex items-center gap-1.5" style={{ color: '#00ff41' }}>
          <span className="w-1.5 h-1.5 rounded-full status-blink" style={{ background: '#00ff41', display: 'inline-block' }}></span>
          OPERATIONAL
        </div>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        {SIDEBAR_NAV.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => {
              if (id === 'scanner') { navigate('/scanner'); return; }
              setActive(id);
            }}
              className="w-full flex items-center gap-3 px-6 py-2.5 font-mono text-[11px] tracking-[0.12em] text-left"
              style={{
                color: isActive ? '#ffffff' : '#444444',
                background: isActive ? '#0f0f0f' : 'transparent',
                borderLeft: isActive ? '2px solid #00ff41' : '2px solid transparent',
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#888888'; }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#444444'; }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {label}
            </button>
          );
        })}

        <div className="mx-6 my-3" style={{ height: 1, background: '#1a1a1a' }} />

        <button onClick={() => navigate('/network')}
          className="w-full flex items-center gap-3 px-6 py-2.5 font-mono text-[11px] tracking-[0.12em] text-left text-[#444444]"
          style={{ borderLeft: '2px solid transparent' }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#888888'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#444444'}
        >
          <Zap className="w-3.5 h-3.5 shrink-0" /> THREAT.NET
        </button>
        <button onClick={() => navigate('/ai')}
          className="w-full flex items-center gap-3 px-6 py-2.5 font-mono text-[11px] tracking-[0.12em] text-left text-[#444444]"
          style={{ borderLeft: '2px solid transparent' }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#888888'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#444444'}
        >
          <Bell className="w-3.5 h-3.5 shrink-0" /> INTEL.AI
        </button>
      </nav>

      <div className="px-6 py-5" style={{ borderTop: '1px solid #1a1a1a' }}>
        <div className="font-mono text-[10px] mb-0.5" style={{ color: '#00ff41' }}>WALLET_CONNECTED</div>
        <div className="font-mono text-[11px] mb-4" style={{ color: '#888888' }}>7xKX...m3nP</div>
        <div className="font-mono text-[10px] mb-1" style={{ color: '#444444' }}>$BAGS_BALANCE:</div>
        <div className="font-mono text-[22px] font-bold text-white mb-3">2,400</div>
        <div className="font-mono text-[10px] px-3 py-1 inline-block" style={{ border: '1px solid #4488ff', color: '#4488ff' }}>
          [ ANALYST_TIER ]
        </div>
      </div>
    </aside>
  );
}

// ── Dashboard Main View ───────────────────────────────────────────────────────

function DashboardView() {
  const [alerts, setAlerts] = useState<AlertItem[]>(INIT_ALERTS);
  const [portfolio, setPortfolio] = useState(INIT_PORTFOLIO);
  const [quickScan, setQuickScan] = useState('');
  const navigate = useNavigate();

  const dismissAlert = (id: number) => setAlerts(a => a.filter(x => x.id !== id));

  const executeExit = (token: string) => {
    setPortfolio(p => p.filter(x => x.token !== token));
    setAlerts(a => [...a, { id: Date.now(), type: 'INFO', age: 'JUST NOW', title: `${token} — POSITION CLOSED`, body: `Exit order executed successfully. Position removed from vault.`, actions: [] }]);
  };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Top stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        {[
          { label: 'CONTRACTS_SCANNED', val: '1,247', delta: '+12 TODAY',       dc: '#00ff41', vc: '#ffffff' },
          { label: 'ACTIVE_ALERTS',     val: String(alerts.filter(a => a.type === 'CRIT').length), delta: `${alerts.filter(a => a.type === 'CRIT').length} CRITICAL`, dc: '#ff2424', vc: '#ff2424' },
          { label: '$BAGS_EARNED',      val: '2,400', delta: '+340 THIS CYCLE',  dc: '#00ff41', vc: '#ffffff' },
          { label: 'OPERATOR_RANK',     val: 'ANALYST', delta: 'LEVEL_02',       dc: '#4488ff', vc: '#ffffff' },
        ].map((s, i) => (
          <div key={i} className="p-6" style={{ borderRight: i < 3 ? '1px solid #1a1a1a' : 'none', background: '#0f0f0f' }}>
            <div className="font-mono text-[10px] mb-2" style={{ color: '#444444' }}>{s.label}</div>
            <div className="font-display font-black text-[36px] leading-none mb-1" style={{ color: s.vc }}>{s.val}</div>
            <div className="font-mono text-[10px]" style={{ color: s.dc }}>{s.delta}</div>
          </div>
        ))}
      </div>

      {/* Main area + alerts panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* Center: portfolio table */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 py-4 font-mono text-[11px]" style={{ borderBottom: '1px solid #1a1a1a', color: '#888888', background: '#0a0a0a' }}>
            VAULT_CONTENTS — THREAT_MONITOR
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#0f0f0f' }}>
                  {['TOKEN', 'VALUE_USD', 'THREAT_SCORE', 'DELTA_24H', 'ALERT_STATUS', 'ACTIONS'].map(h => (
                    <th key={h} className="px-6 py-3 text-left font-mono text-[10px] tracking-[0.12em]" style={{ color: '#444444' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {portfolio.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #141414' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                    <td className="px-6 py-4 font-mono text-[12px] text-white font-bold">{row.token}</td>
                    <td className="px-6 py-4 font-mono text-[12px]" style={{ color: '#888888' }}>${row.value.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[12px]" style={{ color: scoreColor(row.score) }}>
                        {row.score} [{row.label}]
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px]" style={{ color: row.delta < -10 ? '#ff2424' : row.delta < 0 ? '#ffaa00' : '#00ff41' }}>
                      {row.delta > 0 ? '+' : ''}{row.delta}%
                    </td>
                    <td className="px-6 py-4 font-mono text-[11px]"
                      style={{ color: row.blink ? '#ff2424' : row.status === 'MONITORING' ? '#888888' : row.status.includes('WATCH') ? '#ffaa00' : '#444444', animation: row.blink ? 'status-pulse 2s ease infinite' : 'none' }}>
                      {row.status}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => navigate(`/scanner?ca=${encodeURIComponent(row.token)}`)}
                          className="font-mono text-[9px] px-2.5 py-1 hover:text-white transition-colors"
                          style={{ border: '1px solid #333333', color: '#666666' }}>
                          SCAN
                        </button>
                        {row.score < 35 && (
                          <button onClick={() => executeExit(row.token)}
                            className="font-mono text-[9px] px-2.5 py-1 hover:bg-[#ff2424] hover:text-white transition-colors"
                            style={{ border: '1px solid #ff2424', color: '#ff2424' }}>
                            EXIT
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {portfolio.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 font-mono text-[12px] text-center" style={{ color: '#444444' }}>
                      VAULT_EMPTY — All critical positions cleared.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Quick scan bar */}
          <div className="px-6 py-4 flex items-center gap-4" style={{ borderTop: '1px solid #1a1a1a', background: '#0f0f0f' }}>
            <span className="font-mono text-[12px] shrink-0" style={{ color: '#444444' }}>&gt;_ RAPID_SCAN:</span>
            <input type="text" value={quickScan} onChange={e => setQuickScan(e.target.value)}
              placeholder="PASTE CONTRACT ADDRESS — ENTER TO EXECUTE"
              className="flex-1 bg-transparent font-mono text-[12px] text-white focus:outline-none placeholder-[#222222]"
              style={{ borderBottom: '1px solid #333333', paddingBottom: '4px', caretColor: '#00ff41' }}
              onKeyDown={e => { if (e.key === 'Enter' && quickScan.trim()) navigate(`/scanner?ca=${encodeURIComponent(quickScan.trim())}`); }}
            />
            <button onClick={() => { if (quickScan.trim()) navigate(`/scanner?ca=${encodeURIComponent(quickScan.trim())}`); }}
              className="font-mono text-[11px] px-4 py-2 hover:bg-white hover:text-[#080808] transition-colors"
              style={{ border: '1px solid #333333', color: '#888888' }}>
              EXECUTE
            </button>
          </div>
        </div>

        {/* Right: alerts panel */}
        <aside style={{ width: 300, borderLeft: '2px solid #ff2424', background: '#080808', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div className="px-5 py-4 font-mono text-[11px] flex items-center justify-between" style={{ borderBottom: '1px solid #1a1a1a', color: '#888888' }}>
            <span>LIVE_ALERTS // FEED</span>
            <span className="status-blink" style={{ color: alerts.some(a => a.type === 'CRIT') ? '#ff2424' : '#00ff41', fontSize: 16 }}>●</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence>
              {alerts.map(alert => (
                <motion.div key={alert.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.15 }}
                  className="p-4" style={{ borderBottom: '1px solid #141414' }}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono text-[10px]" style={{ color: alertTypeColor(alert.type) }}>[{alert.type}]</span>
                    <span className="font-mono text-[10px]" style={{ color: '#444444' }}>{alert.age}</span>
                  </div>
                  <div className="font-mono text-[11px] text-white mb-1 leading-tight">{alert.title}</div>
                  <div className="font-mono text-[10px] mb-3 leading-relaxed" style={{ color: '#666666' }}>{alert.body}</div>
                  {alert.actions.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {alert.actions.map(a => (
                        <button key={a}
                          onClick={() => {
                            if (a === 'DISMISS') dismissAlert(alert.id);
                            if (a === 'EXECUTE_EXIT') { executeExit('$FAKECOIN'); dismissAlert(alert.id); }
                            if (a === 'INVESTIGATE') navigate(`/scanner?ca=${'$FAKECOIN'}`);
                          }}
                          className="font-mono text-[9px] px-2.5 py-1.5 transition-colors"
                          style={{ border: `1px solid ${a === 'EXECUTE_EXIT' ? '#ff2424' : '#333333'}`, color: a === 'EXECUTE_EXIT' ? '#ff2424' : '#666666' }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.background = a === 'EXECUTE_EXIT' ? '#ff2424' : '#222222';
                            (e.currentTarget as HTMLElement).style.color = '#ffffff';
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.background = 'transparent';
                            (e.currentTarget as HTMLElement).style.color = a === 'EXECUTE_EXIT' ? '#ff2424' : '#666666';
                          }}>
                          [{a}]
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            {alerts.length === 0 && (
              <div className="p-8 font-mono text-[11px] text-center" style={{ color: '#444444' }}>
                NO_ACTIVE_ALERTS<br />
                <span className="text-[10px]">All clear. Monitoring...</span>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

// ── Vault View ────────────────────────────────────────────────────────────────

function VaultView() {
  const [wallets, setWallets] = useState([
    { address: '7xKX...m3nP', label: 'PRIMARY', tokens: 4, alerts: 1, status: 'MONITORED' },
    { address: 'Ab3N...p9qM', label: 'TRADING', tokens: 12, alerts: 0, status: 'MONITORED' },
  ]);
  const [newWallet, setNewWallet] = useState('');

  const addWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWallet.trim()) return;
    setWallets(w => [...w, { address: newWallet.slice(0, 4) + '...' + newWallet.slice(-4), label: 'CUSTOM', tokens: 0, alerts: 0, status: 'PENDING' }]);
    setNewWallet('');
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="font-mono text-[11px] tracking-[0.2em]" style={{ color: '#888888' }}>VAULT.GUARD — WALLET SURVEILLANCE</div>

      {/* Add wallet */}
      <form onSubmit={addWallet} style={{ border: '1px solid #1a1a1a', background: '#0f0f0f', padding: '24px' }}>
        <div className="font-mono text-[11px] mb-4" style={{ color: '#00ff41' }}>&gt;_ ADD_WALLET TO VAULT:</div>
        <div className="flex gap-3">
          <input type="text" value={newWallet} onChange={e => setNewWallet(e.target.value)}
            placeholder="PASTE SOLANA WALLET ADDRESS..."
            className="flex-1 bg-transparent font-mono text-[13px] text-white focus:outline-none"
            style={{ borderBottom: '1px solid #333333', paddingBottom: '8px', caretColor: '#00ff41' }}
          />
          <button type="submit" className="font-mono text-[11px] px-5 py-2 hover:bg-white hover:text-[#080808] transition-colors"
            style={{ border: '1px solid #ffffff', color: '#ffffff' }}>
            [ ADD ]
          </button>
        </div>
      </form>

      {/* Wallet list */}
      <div style={{ border: '1px solid #1a1a1a' }}>
        <div className="px-6 py-4 font-mono text-[11px]" style={{ borderBottom: '1px solid #1a1a1a', color: '#888888', background: '#0f0f0f' }}>
          MONITORED_WALLETS [{wallets.length}]
        </div>
        {wallets.map((w, i) => (
          <div key={i} className="flex items-center justify-between px-6 py-5" style={{ borderBottom: i < wallets.length - 1 ? '1px solid #141414' : 'none' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <div className="flex items-center gap-6">
              <span className="w-2 h-2 rounded-full" style={{ background: '#00ff41', animation: 'status-pulse 2s ease infinite' }}></span>
              <div>
                <div className="font-mono text-[13px] text-white mb-1">{w.address}</div>
                <div className="font-mono text-[10px]" style={{ color: '#444444' }}>[{w.label}] · {w.tokens} TOKENS · {w.alerts} ALERTS</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px]" style={{ color: '#00ff41' }}>{w.status}</span>
              <button onClick={() => setWallets(prev => prev.filter((_, j) => j !== i))}
                className="font-mono text-[10px] px-3 py-1.5 transition-colors hover:bg-[#ff2424] hover:text-white"
                style={{ border: '1px solid #333333', color: '#666666' }}>
                REMOVE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Leaderboard View ─────────────────────────────────────────────────────────

function LeaderboardView() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="font-mono text-[11px] tracking-[0.2em] mb-6" style={{ color: '#888888' }}>OPERATOR_LEADERBOARD // TOP_ANALYSTS</div>
      <div style={{ border: '1px solid #1a1a1a' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#0f0f0f' }}>
              {['RANK', 'OPERATOR', 'TIER', 'REPORTS', 'ACCURACY', '$BAGS_EARNED'].map(h => (
                <th key={h} className="px-6 py-4 text-left font-mono text-[10px] tracking-[0.12em]" style={{ color: '#444444' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LEADERBOARD_DATA.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #141414' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <td className="px-6 py-4 font-mono text-[14px] font-bold" style={{ color: i === 0 ? '#ffaa00' : i < 3 ? '#888888' : '#444444' }}>
                  #{row.rank}
                </td>
                <td className="px-6 py-4 font-mono text-[12px] text-white">{row.handle}</td>
                <td className="px-6 py-4 font-mono text-[10px]" style={{ color: '#4488ff' }}>[{row.tier}]</td>
                <td className="px-6 py-4 font-mono text-[12px]" style={{ color: '#888888' }}>{row.reports}</td>
                <td className="px-6 py-4 font-mono text-[12px]" style={{ color: '#00ff41' }}>{row.accuracy}</td>
                <td className="px-6 py-4 font-mono text-[12px] text-white">{row.bags}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Reports View ──────────────────────────────────────────────────────────────

function ReportsView() {
  const reports = [
    { id: '#5021', token: '$FAKECOIN',  type: 'MINT_AUTHORITY',   status: 'VERIFIED',  bags: '1,755', date: '2026-04-23' },
    { id: '#4889', token: '$SCAMCOIN',  type: 'RUG_PULL',         status: 'VERIFIED',  bags: '2,100', date: '2026-04-21' },
    { id: '#4471', token: '$HONEYTRAP', type: 'HONEYPOT',         status: 'VERIFIED',  bags: '890',   date: '2026-04-18' },
    { id: '#4200', token: '$MOONSHOT2', type: 'DEV_WALLET_DRAIN', status: 'PENDING',   bags: '—',     date: '2026-04-15' },
    { id: '#3981', token: '$PUMPFUN99', type: 'FAKE_RENOUNCE',    status: 'DISPUTED',  bags: '—',     date: '2026-04-10' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="font-mono text-[11px] tracking-[0.2em] mb-6" style={{ color: '#888888' }}>SUBMITTED_REPORTS — HISTORY</div>
      <div style={{ border: '1px solid #1a1a1a' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#0f0f0f' }}>
              {['REPORT_ID', 'TOKEN', 'VECTOR_TYPE', 'STATUS', '$BAGS_EARNED', 'DATE'].map(h => (
                <th key={h} className="px-6 py-4 text-left font-mono text-[10px] tracking-[0.12em]" style={{ color: '#444444' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #141414' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#0d0d0d'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <td className="px-6 py-4 font-mono text-[12px]" style={{ color: '#4488ff' }}>{r.id}</td>
                <td className="px-6 py-4 font-mono text-[12px] text-white">{r.token}</td>
                <td className="px-6 py-4 font-mono text-[11px]" style={{ color: '#666666' }}>{r.type}</td>
                <td className="px-6 py-4">
                  <span className="font-mono text-[10px] px-2 py-1" style={{
                    color: r.status === 'VERIFIED' ? '#00ff41' : r.status === 'DISPUTED' ? '#ff2424' : '#ffaa00',
                    border: `1px solid ${r.status === 'VERIFIED' ? '#00ff41' : r.status === 'DISPUTED' ? '#ff2424' : '#ffaa00'}`,
                  }}>{r.status}</span>
                </td>
                <td className="px-6 py-4 font-mono text-[12px]" style={{ color: r.bags === '—' ? '#444444' : '#00ff41' }}>{r.bags}</td>
                <td className="px-6 py-4 font-mono text-[11px]" style={{ color: '#444444' }}>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Config View ───────────────────────────────────────────────────────────────

function ConfigView() {
  const [config, setConfig] = useState({
    alertEmail: '',
    telegramHandle: '',
    critThreshold: '35',
    warnThreshold: '65',
    autoAlerts: true,
    emailDigest: false,
  });
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="font-mono text-[11px] tracking-[0.2em] mb-6" style={{ color: '#888888' }}>CONFIG.SYS — OPERATOR SETTINGS</div>
      <form onSubmit={save} className="max-w-[560px] space-y-8">
        {/* Notifications */}
        <div style={{ border: '1px solid #1a1a1a', background: '#0f0f0f', padding: '24px' }}>
          <div className="font-mono text-[11px] mb-6" style={{ color: '#00ff41' }}>&gt;_ NOTIFICATION_CONFIG</div>
          {[
            { key: 'alertEmail', label: 'ALERT_EMAIL:', placeholder: 'you@domain.com', type: 'email' },
            { key: 'telegramHandle', label: 'TELEGRAM_HANDLE:', placeholder: '@username', type: 'text' },
          ].map(field => (
            <div key={field.key} className="mb-5">
              <div className="font-mono text-[10px] mb-2" style={{ color: '#444444' }}>{field.label}</div>
              <input type={field.type} value={(config as any)[field.key]} placeholder={field.placeholder}
                onChange={e => setConfig(c => ({ ...c, [field.key]: e.target.value }))}
                className="w-full bg-transparent font-mono text-[12px] text-white focus:outline-none pb-2"
                style={{ borderBottom: '1px solid #333333', caretColor: '#00ff41' }}
              />
            </div>
          ))}
          <div className="flex items-center justify-between py-3" style={{ borderTop: '1px solid #1a1a1a' }}>
            <span className="font-mono text-[11px]" style={{ color: '#888888' }}>AUTO_ALERTS_ENABLED</span>
            <button type="button" onClick={() => setConfig(c => ({ ...c, autoAlerts: !c.autoAlerts }))}
              className="font-mono text-[10px] px-4 py-1.5 transition-colors"
              style={{ border: `1px solid ${config.autoAlerts ? '#00ff41' : '#333333'}`, color: config.autoAlerts ? '#00ff41' : '#666666' }}>
              {config.autoAlerts ? '[ ON ]' : '[ OFF ]'}
            </button>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="font-mono text-[11px]" style={{ color: '#888888' }}>DAILY_EMAIL_DIGEST</span>
            <button type="button" onClick={() => setConfig(c => ({ ...c, emailDigest: !c.emailDigest }))}
              className="font-mono text-[10px] px-4 py-1.5 transition-colors"
              style={{ border: `1px solid ${config.emailDigest ? '#00ff41' : '#333333'}`, color: config.emailDigest ? '#00ff41' : '#666666' }}>
              {config.emailDigest ? '[ ON ]' : '[ OFF ]'}
            </button>
          </div>
        </div>

        {/* Thresholds */}
        <div style={{ border: '1px solid #1a1a1a', background: '#0f0f0f', padding: '24px' }}>
          <div className="font-mono text-[11px] mb-6" style={{ color: '#ffaa00' }}>&gt;_ ALERT_THRESHOLDS</div>
          {[
            { key: 'critThreshold', label: 'CRITICAL_THRESHOLD (score ≤):', color: '#ff2424' },
            { key: 'warnThreshold', label: 'WARNING_THRESHOLD (score ≤):',  color: '#ffaa00' },
          ].map(field => (
            <div key={field.key} className="mb-5">
              <div className="font-mono text-[10px] mb-2" style={{ color: '#444444' }}>{field.label}</div>
              <div className="flex items-center gap-4">
                <input type="range" min={0} max={100} value={(config as any)[field.key]}
                  onChange={e => setConfig(c => ({ ...c, [field.key]: e.target.value }))}
                  className="flex-1 accent-white"
                />
                <span className="font-mono text-[14px] font-bold w-10 text-right" style={{ color: field.color }}>
                  {(config as any)[field.key]}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" className="font-mono text-[12px] px-8 py-3.5 text-white hover:bg-white hover:text-[#080808] transition-colors tracking-[0.15em]"
            style={{ border: '1px solid #ffffff' }}>
            [ SAVE_CONFIG ]
          </button>
          {saved && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="font-mono text-[11px]" style={{ color: '#00ff41' }}>
              CONFIG_SAVED ✓
            </motion.span>
          )}
        </div>
      </form>
    </div>
  );
}

// ── Root Dashboard Page ───────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeView, setActiveView] = useState<ViewId>('dashboard');

  const viewMap: Record<ViewId, React.ReactNode> = {
    dashboard:   <DashboardView />,
    scanner:     null,
    vault:       <VaultView />,
    leaderboard: <LeaderboardView />,
    reports:     <ReportsView />,
    config:      <ConfigView />,
  };

  return (
    <div className="flex overflow-hidden" style={{ background: '#080808', height: 'calc(100vh - 48px)', marginTop: '48px' }}>
      {/* Sidebar */}
      <Sidebar active={activeView} setActive={setActiveView} />

      {/* Main panel */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 h-11 shrink-0" style={{ borderBottom: '1px solid #1a1a1a', background: '#0a0a0a' }}>
          <div className="font-mono text-[12px] tracking-[0.2em]" style={{ color: '#888888' }}>
            {activeView.toUpperCase().replace('-', '.')} — THREAT OVERVIEW
          </div>
          <div className="font-mono text-[10px]" style={{ color: '#444444' }}>
            LAST_SCAN: <LiveClock />
          </div>
        </div>

        {/* View content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeView} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}
            className="flex flex-1 overflow-hidden">
            {viewMap[activeView]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
