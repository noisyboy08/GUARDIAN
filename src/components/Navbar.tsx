import { useState, useEffect } from 'react';

import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { to: '/scanner', label: 'SCANNER.EXE' },
  { to: '/dashboard', label: 'VAULT.LOGS' },
  { to: '/network', label: 'THREAT.NET' },
  { to: '/ai', label: 'INTEL.AI' },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <>
      <nav
        className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 h-12"
        style={{
          background: '#080808',
          borderBottom: scrolled ? '1px solid #1a1a1a' : '1px solid transparent',
          transition: 'border-color 0.15s linear',
        }}
      >
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div
            className="w-6 h-6 flex items-center justify-center"
            style={{ border: '1px solid #ffffff' }}
          >
            <Shield className="w-3.5 h-3.5 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-mono text-[13px] text-white tracking-wide">
            GUARDIAN <span style={{ color: '#444444' }}>//</span> BUREAU
          </span>
        </Link>

        {/* Center: Nav links — desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="font-mono text-[11px] tracking-[0.15em] transition-none"
                style={{
                  color: active ? '#ffffff' : '#666666',
                  textDecoration: active ? 'underline' : 'none',
                  textDecorationColor: active ? '#ff2424' : 'transparent',
                  textUnderlineOffset: '4px',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#666666'; }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right: CTAs */}
        <div className="flex items-center gap-3">
          <Link
            to="/scanner"
            className="hidden sm:flex items-center font-mono text-[11px] text-[#888888] px-3.5 py-1.5 transition-colors"
            style={{ border: '1px solid #333333' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = '#ffffff';
              (e.currentTarget as HTMLElement).style.color = '#ffffff';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = '#333333';
              (e.currentTarget as HTMLElement).style.color = '#888888';
            }}
          >
            [ INIT_SCAN ]
          </Link>
          <Link
            to="/dashboard"
            className="font-mono text-[11px] text-white px-4 py-1.5 transition-colors"
            style={{ border: '1px solid #ffffff' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = '#ffffff';
              (e.currentTarget as HTMLElement).style.color = '#080808';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.color = '#ffffff';
            }}
          >
            ACCESS VAULT
          </Link>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white ml-2"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="fixed inset-0 z-40 flex flex-col pt-12"
            style={{ background: '#080808', borderTop: '1px solid #1a1a1a' }}
          >
            <div className="flex flex-col p-8 gap-6">
              {NAV_LINKS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="font-mono text-[14px] text-[#888888] tracking-[0.15em] hover:text-white transition-none py-4"
                  style={{ borderBottom: '1px solid #1a1a1a' }}
                >
                  {label}
                </Link>
              ))}
              <Link to="/scanner" className="font-mono text-[13px] text-white px-6 py-4 text-center mt-4" style={{ border: '1px solid #ffffff' }}>
                [ INITIALIZE SCAN ]
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
