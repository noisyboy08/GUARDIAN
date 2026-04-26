import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { DitheringShader } from './ui/dithering-shader';

const MARQUEE_ITEMS = [
  'BUILT ON SOLANA',
  'NATIVE BAGS.FM INTEGRATION',
  'HELIUS RPC POWERED',
  'AI THREAT ENGINE v3',
  '247K+ CONTRACTS SCANNED',
  '$18.2B VALUE PROTECTED',
  '99.2% ACCURACY RATE',
  'ZERO WALLET EXPOSURE',
];

function FooterShader() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1400, h: 280 });

  useEffect(() => {
    const update = () => {
      if (ref.current) {
        const parent = ref.current.parentElement;
        if (parent) setSize({ w: parent.offsetWidth, h: parent.offsetHeight });
      }
    };
    // Use MutationObserver + ResizeObserver for reliable sizing
    const ro = new ResizeObserver(update);
    if (ref.current?.parentElement) ro.observe(ref.current.parentElement);
    update();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      <DitheringShader
        width={size.w}
        height={size.h}
        shape="ripple"
        type="8x8"
        colorBack="#080808"
        colorFront="#ff2424"
        pxSize={4}
        speed={0.3}
        style={{ width: '100%', height: '100%', opacity: 0.2 }}
      />
      {/* Left-right edge vignettes to keep it contained */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0f0f0f 3%, transparent 18%, transparent 82%, #0f0f0f 97%)' }} />
      {/* Top + bottom fades */}
      <div className="absolute inset-x-0 top-0 h-8" style={{ background: 'linear-gradient(to bottom, #0f0f0f, transparent)' }} />
      <div className="absolute inset-x-0 bottom-0 h-8" style={{ background: 'linear-gradient(to top, #0f0f0f, transparent)' }} />
    </div>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: '#0f0f0f', borderTop: '1px solid #1a1a1a' }}>

      {/* CTA Strip */}
      <div className="px-8 md:px-16 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div>
          <div className="font-mono text-[11px] text-[#444444] tracking-[0.15em] mb-3">— DEPLOY GUARDIAN</div>
          <h2 className="font-display text-[48px] md:text-[64px] font-black text-white leading-none uppercase">
            Ready to secure your<br />
            <span style={{ color: '#ff2424' }}>wallet</span> that actually<br />
            <span style={{ fontStyle: 'italic', color: '#00ff41' }}>works.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <Link
            to="/scanner"
            className="font-mono text-[12px] text-white px-8 py-4 tracking-[0.15em] uppercase text-center hover:bg-white hover:text-[#080808] transition-colors"
            style={{ border: '1px solid #ffffff' }}
          >
            Start a Scan →
          </Link>
          <div className="font-mono text-[11px] text-[#444444] text-center">support@guardian.so</div>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="overflow-hidden py-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: [0, -1400] }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="font-display text-[22px] font-bold text-[#1a1a1a] uppercase flex items-center gap-12">
              {item}
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#333333' }}></span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Footer Grid */}
      <div className="px-8 md:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-12" style={{ borderBottom: '1px solid #1a1a1a' }}>
        {/* Col 1: Brand */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center" style={{ border: '2px solid #ffffff' }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-[18px] font-bold text-white">GUARDIAN.</span>
          </Link>
          <p className="font-mono text-[11px] text-[#666666] leading-[1.8]">
            A threat intelligence platform for Solana token safety. Built for the Bags.fm ecosystem. Know before you lose.
          </p>
          {/* Live Clock */}
          <div style={{ border: '1px solid #1a1a1a', background: '#080808' }} className="inline-flex flex-col px-4 py-3 w-fit">
            <span className="font-mono text-[9px] text-[#444444] tracking-[0.2em] mb-1">UTC+5:30 · IST</span>
            <LiveClock />
          </div>
        </div>

        {/* Col 2: Company */}
        <div>
          <div className="font-mono text-[10px] text-[#444444] tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="inline-block w-6 h-px" style={{ background: '#444444' }}></span>
            COMPANY
          </div>
          <div className="flex flex-col gap-4">
            {['About', 'How It Works', 'Roadmap', 'Changelog', 'Careers'].map(link => (
              <Link key={link} to="/" className="font-mono text-[12px] text-[#666666] hover:text-white transition-none"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ffffff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#666666'}
              >{link}</Link>
            ))}
          </div>
        </div>

        {/* Col 3: Product */}
        <div>
          <div className="font-mono text-[10px] text-[#444444] tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="inline-block w-6 h-px" style={{ background: '#444444' }}></span>
            PRODUCT
          </div>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Scanner.exe', to: '/scanner' },
              { label: 'Vault.Guard', to: '/dashboard' },
              { label: 'Intel.AI', to: '/ai' },
              { label: 'Threat.Net', to: '/network' },
              { label: 'Pricing', to: '/#pricing' },
            ].map(link => (
              <Link key={link.label} to={link.to} className="font-mono text-[12px] text-[#666666]"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ffffff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#666666'}
              >{link.label}</Link>
            ))}
          </div>
        </div>

        {/* Col 4: Reach + Subscribe */}
        <div>
          <div className="font-mono text-[10px] text-[#444444] tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="inline-block w-6 h-px" style={{ background: '#444444' }}></span>
            REACH US
          </div>
          <div className="flex flex-col gap-3 font-mono text-[11px] mb-8">
            <div>
              <div className="text-[#444444] mb-1">EMAIL</div>
              <div className="text-[#888888]">support@guardian.so</div>
            </div>
            <div>
              <div className="text-[#444444] mb-1">BUILT ON</div>
              <div className="text-[#888888]">Solana · Bags.fm · Helius</div>
            </div>
          </div>

          <div className="font-mono text-[10px] text-[#444444] tracking-[0.2em] mb-3 flex items-center gap-2">
            <span className="inline-block w-6 h-px" style={{ background: '#444444' }}></span>
            STAY IN THE LOOP
          </div>
          <p className="font-mono text-[11px] text-[#666666] mb-4 leading-[1.7]">
            Threat alerts, updates, new vectors —<br />once a month, never spammy.
          </p>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="you@wallet.sol"
              className="font-mono text-[11px] text-white px-4 py-3 w-full focus:outline-none"
              style={{ background: '#080808', border: '1px solid #1a1a1a', color: '#ffffff' }}
              onFocus={e => (e.target as HTMLElement).style.borderColor = '#ffffff'}
              onBlur={e => (e.target as HTMLElement).style.borderColor = '#1a1a1a'}
            />
            <button
              type="submit"
              className="font-mono text-[11px] text-white px-4 py-3 hover:bg-white hover:text-[#080808] transition-colors"
              style={{ background: '#00ff41', color: '#080808', border: 'none' }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ── Giant animated GUARDIAN text ── */}
      <div className="relative overflow-hidden" style={{ borderBottom: '1px solid #1a1a1a', minHeight: '160px', display: 'flex', alignItems: 'center' }}>
        <FooterShader />
        {/* Solid full-white GUARDIAN, sized to fill the container width */}
        <div
          className="relative z-10 font-display font-black uppercase text-center leading-none select-none pointer-events-none w-full"
          style={{
            fontSize: 'clamp(60px, 14.5vw, 240px)',
            color: '#ffffff',
            letterSpacing: '-0.04em',
            whiteSpace: 'nowrap',
            padding: '16px 24px',
          }}
        >
          GUARDIAN
        </div>
      </div>

      {/* Social + Legal */}
      <div className="px-8 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-[10px] text-[#333333]">
          © 2026 GUARDIAN BUREAU. BUILT ON SOLANA. POWERED BY $BAGS. NOT FINANCIAL ADVICE.
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 font-mono text-[11px] text-[#666666]">
            {['[X]', '[TG]', '[DC]'].map(s => (
              <a key={s} href="#" className="hover:text-white transition-none"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ffffff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#666666'}
              >{s}</a>
            ))}
          </div>
          <div className="w-px h-4" style={{ background: '#333333' }}></div>
          <div className="flex gap-4 font-mono text-[10px] text-[#444444]">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
          <div className="w-px h-4" style={{ background: '#333333' }}></div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-[10px] text-[#444444] hover:text-white flex items-center gap-1"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

function LiveClock() {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-[20px] font-bold text-white">
      {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
    </span>
  );
}
