import React from 'react';
import { Terminal, Lock } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto border border-white/20 p-12 text-center bg-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-white/20 -mt-12 -mr-12 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-white/20 -mb-12 -ml-12 pointer-events-none"></div>

          <Lock className="w-16 h-16 text-guardian-blue mx-auto mb-6 group-hover:scale-110 transition-transform" />
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">Vault.Logs</h1>
          <p className="font-mono text-sm text-white/50 tracking-widest uppercase mb-8">Authenticate Privy Wallet to Access User Dashboard</p>
          
          <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-guardian-blue hover:text-white transition-all mx-auto block shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Connect Wallet
          </button>
        </div>
      </div>
    </div>
  );
}
