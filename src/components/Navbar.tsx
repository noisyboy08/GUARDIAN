import React from 'react';
import { Shield, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  return (
    <nav className="fixed top-0 inset-x-0 h-16 z-50 flex items-center justify-between px-6 bg-black border-b border-white/10 font-mono text-xs uppercase tracking-widest">
      <Link to="/" className="flex items-center gap-4 group">
        <div className="flex items-center justify-center w-8 h-8 bg-white text-black group-hover:bg-guardian-blue group-hover:text-white transition-colors cursor-pointer">
          <Shield className="w-4 h-4" />
        </div>
        <span className="font-bold tracking-tight">GUARDIAN // BUREAU</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-white/50">
        <Link to="/scanner" className={`${location.pathname === '/scanner' ? 'text-guardian-blue font-bold' : 'hover:text-white'} transition-colors`}>Scanner.exe</Link>
        <Link to="/dashboard" className={`${location.pathname === '/dashboard' ? 'text-guardian-blue font-bold' : 'hover:text-white'} transition-colors`}>Vault.Logs</Link>
        <Link to="/network" className={`${location.pathname === '/network' ? 'text-guardian-blue font-bold' : 'hover:text-white'} transition-colors`}>Threat.Net</Link>
        <Link to="/economics" className={`${location.pathname === '/economics' ? 'text-guardian-blue font-bold' : 'hover:text-white'} transition-colors`}>Token.Econ</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/scanner" className="hidden sm:block px-4 py-2 hover:bg-white/10 border border-transparent transition-colors">
          [ Init_Scan ]
        </Link>
        <Link to="/dashboard" className="px-5 py-2.5 bg-white text-black hover:bg-guardian-blue hover:text-white transition-colors font-bold shadow-[4px_4px_0px_0px_rgba(0,68,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,68,255,1)] hover:opacity-100 uppercase">
          Access Vault
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
