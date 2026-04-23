import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Activity, ShieldAlert, CheckCircle, Terminal, AlertTriangle, Cpu } from 'lucide-react';

export default function Scanner() {
  const [address, setAddress] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<null | 'safe' | 'danger'>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    
    setIsScanning(true);
    setResult(null);
    
    // Simulate API delay
    setTimeout(() => {
      setIsScanning(false);
      // Mock logic: if address lacks 'safe', randomly assign, else assign danger
      setResult(address.length % 2 === 0 ? 'danger' : 'safe');
    }, 2500);
  };

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-10 border-b border-white/20 pb-6">
            <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Scanner.exe</h1>
            <p className="font-mono text-xs text-white/50 tracking-widest uppercase">Intelligent Sol Contract Analysis // Layer 01</p>
          </div>

          <form onSubmit={handleScan} className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1 flex items-center border border-white/30 bg-white/5 focus-within:border-guardian-blue transition-colors relative group">
              <div className="p-4 border-r border-white/20"><Search className="w-5 h-5 text-white/50" /></div>
              <input 
                type="text" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter Solana Contract Address (e.g. 7vfCXT...)" 
                className="w-full bg-transparent py-4 px-6 font-mono text-lg focus:outline-none placeholder:text-white/20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                <span className="w-1.5 h-4 bg-white/30 animate-pulse"></span>
              </div>
            </div>
            <button 
              type="submit"
              disabled={!address || isScanning}
              className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-guardian-blue hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isScanning ? 'Executing...' : 'Analyze'} <Activity className="w-4 h-4" />
            </button>
          </form>

          <AnimatePresence mode="wait">
            {isScanning && (
              <motion.div 
                key="scanning"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="border border-guardian-blue/50 bg-guardian-blue/10 p-8 font-mono text-sm shadow-[0_0_30px_rgba(0,102,255,0.15)]"
              >
                <div className="flex items-center gap-4 mb-6 text-guardian-blue">
                  <Cpu className="w-6 h-6 animate-spin" />
                  <span className="uppercase tracking-widest text-lg font-bold">Bytecode Analysis Active</span>
                </div>
                <div className="space-y-2 text-white/60">
                  <p>[+] Connecting to Helius RPC Node...</p>
                  <p>[+] Downloading contract ABI structure...</p>
                  <p>[+] Analyzing liquidity mint authority...</p>
                  <p>[+] Running heuristic NLP model...</p>
                  <div className="w-full h-1 bg-white/10 mt-4 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-guardian-blue"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {result === 'danger' && (
              <motion.div 
                key="danger"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid md:grid-cols-3 gap-6"
              >
                <div className="col-span-1 border border-guardian-red/50 bg-guardian-red/10 p-8 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(255,51,51,0.2)]">
                  <ShieldAlert className="w-20 h-20 text-guardian-red mb-6" />
                  <div className="text-7xl font-bold text-guardian-red mb-2">12</div>
                  <div className="font-mono text-xs text-guardian-red/80 tracking-widest uppercase">Guardian Score</div>
                </div>
                <div className="col-span-2 border border-white/20 p-8 bg-white/5 space-y-6 flex flex-col justify-center">
                  <div>
                    <h3 className="text-2xl font-bold uppercase text-guardian-red flex items-center gap-2 mb-2">
                       <AlertTriangle className="w-6 h-6" /> DO NOT APE
                    </h3>
                    <p className="text-white/60 font-mono text-sm leading-relaxed">
                      Our engines detected a 99% probability of a honeypot or rug pull. The mint authority has NOT been revoked, meaning the developer can infinitely print new tokens and drain the liquidity pool.
                    </p>
                  </div>
                  <div className="font-mono text-xs space-y-2 pt-4 border-t border-white/10">
                     <div className="flex justify-between items-center text-white/40">
                       <span>Mint Authority Active:</span>
                       <span className="text-guardian-red font-bold">TRUE</span>
                     </div>
                     <div className="flex justify-between items-center text-white/40">
                       <span>Top 10 Holders Own:</span>
                       <span className="text-guardian-amber font-bold">87.4%</span>
                     </div>
                     <div className="flex justify-between items-center text-white/40">
                       <span>Liquidity Locked:</span>
                       <span className="text-guardian-red font-bold">0%</span>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}

            {result === 'safe' && (
              <motion.div 
                key="safe"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid md:grid-cols-3 gap-6"
              >
                <div className="col-span-1 border border-guardian-green/50 bg-guardian-green/10 p-8 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(0,255,102,0.15)]">
                  <CheckCircle className="w-20 h-20 text-guardian-green mb-6" />
                  <div className="text-7xl font-bold text-guardian-green mb-2">94</div>
                  <div className="font-mono text-xs text-guardian-green/80 tracking-widest uppercase">Guardian Score</div>
                </div>
                <div className="col-span-2 border border-white/20 p-8 bg-white/5 space-y-6 flex flex-col justify-center">
                  <div>
                    <h3 className="text-2xl font-bold uppercase text-guardian-green flex items-center gap-2 mb-2">
                       <Activity className="w-6 h-6" /> VERIFIED SAFE
                    </h3>
                    <p className="text-white/60 font-mono text-sm leading-relaxed">
                      This contract contains standard SPL logic with no detected malicious vectors. Mint authority is revoked, liquidity is solidly locked via Raydium, and the developer wallet holds less than 2%.
                    </p>
                  </div>
                  <div className="font-mono text-xs space-y-2 pt-4 border-t border-white/10">
                     <div className="flex justify-between items-center text-white/40">
                       <span>Mint Authority Active:</span>
                       <span className="text-guardian-green font-bold">FALSE</span>
                     </div>
                     <div className="flex justify-between items-center text-white/40">
                       <span>Top 10 Holders Own:</span>
                       <span className="text-white font-bold">14.2%</span>
                     </div>
                     <div className="flex justify-between items-center text-white/40">
                       <span>Liquidity Locked:</span>
                       <span className="text-guardian-green font-bold">100% (6 Months)</span>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CLI Logs section */}
          <div className="mt-16 border border-white/20 bg-black p-4">
            <div className="flex items-center gap-2 border-b border-white/20 pb-4 mb-4">
              <Terminal className="w-4 h-4 text-white/50" />
              <span className="font-mono text-xs text-white/50 tracking-widest uppercase">Live Global Scans</span>
            </div>
            <div className="font-mono text-xs text-white/30 space-y-2 h-32 overflow-hidden relative">
               <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
               <p>&gt; Scan Request: 8jFk...9Xm [0ms] -&gt; <span className="text-guardian-red">RUG_DETECTED</span></p>
               <p>&gt; Scan Request: 2kP1...7zT [0ms] -&gt; <span className="text-guardian-green">SAFE</span></p>
               <p>&gt; AI Engine updated heuristics (Vector 0x4a)</p>
               <p>&gt; Scan Request: 9vQm...1bC [0ms] -&gt; <span className="text-guardian-amber">WARNING: CA CONCENTRATION</span></p>
               <p>&gt; Awaiting command...</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
