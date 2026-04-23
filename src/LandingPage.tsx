import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Play, Search, Activity, Hash, Terminal } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 inset-x-0 h-16 z-50 flex items-center justify-between px-6 bg-black border-b border-white/10 font-mono text-xs uppercase tracking-widest">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-8 h-8 bg-white text-black hover:bg-guardian-blue hover:text-white transition-colors cursor-pointer">
          <Shield className="w-4 h-4" />
        </div>
        <span className="font-bold tracking-tight">GUARDIAN // BUREAU</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-white/50">
        <a href="#system" className="hover:text-white transition-colors">System.Req</a>
        <a href="#data" className="hover:text-white transition-colors">Data.Logs</a>
        <a href="#nodes" className="hover:text-white transition-colors">Node.Net</a>
        <a href="#docs" className="hover:text-white transition-colors">Read.Me</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden sm:block px-4 py-2 hover:bg-white/10 border border-transparent transition-colors">
          [ Init_Scan ]
        </button>
        <button className="px-5 py-2.5 bg-white text-black hover:bg-guardian-blue hover:text-white transition-colors font-bold shadow-[4px_4px_0px_0px_rgba(0,68,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,68,255,1)] hover:opacity-100 uppercase">
          Execute App
        </button>
      </div>
    </nav>
  );
};

const GridBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-20">
    <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}></div>
  </div>
);

const HeroMockup = () => {
  return (
    <div className="w-full max-w-xl mx-auto border border-white/20 bg-black p-1 relative group mt-16 md:mt-0 font-mono text-xs text-white/70">
      <div className="flex items-center justify-between border-b border-white/20 px-3 py-2 bg-white/5">
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3" />
          <span>guardian_intel.exe</span>
        </div>
        <span className="text-guardian-blue">v1.2.0-rc</span>
      </div>
      
      <div className="p-8 space-y-6">
        <div className="flex flex-col gap-2">
          <span className="uppercase text-white/50 tracking-widest font-bold">Target Contract Address:</span>
          <div className="flex items-center border border-white/20 bg-black group-hover:border-guardian-blue transition-colors drop-shadow-[0_0_15px_rgba(0,68,255,0.2)]">
            <div className="p-3 bg-white/5 border-r border-white/20"><Search className="w-4 h-4 text-white/80" /></div>
            <input 
              type="text" 
              placeholder="0x..." 
              className="w-full bg-transparent py-4 px-4 focus:outline-none uppercase text-white placeholder:text-white/20"
              readOnly
            />
          </div>
        </div>
        
        <button className="w-full py-4 bg-white/5 hover:bg-white text-white hover:text-black border border-white/30 uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-3">
          Deploy Scanner <Activity className="w-4 h-4" />
        </button>
      </div>
      
      <div className="absolute -bottom-4 -right-4 bg-black border border-white/20 px-2 py-1 text-[10px] text-guardian-green tracking-[0.2em]">SYS.ACTIVE</div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-black selection:bg-white selection:text-black">
      <GridBackground />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
        
        <div className="w-full md:w-[55%] flex flex-col items-start text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 font-mono text-xs tracking-widest text-white/80 mb-8 border border-white/20 px-4 py-2 bg-white/5"
          >
            <div className="w-2 h-2 bg-guardian-green animate-pulse"></div>
            SYS.STATUS = [ONLINE]
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-[6.5rem] font-bold tracking-tighter uppercase leading-[0.9] mb-8"
          >
            Fatal <br />
            Errors <br />
            <span className="text-guardian-red line-through decoration-4 decoration-white/30">Prevented.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-lg mb-12 font-mono leading-relaxed"
          >
            Guardian parses Solana smart contracts in strict real-time. Translates malicious vectors into plain English. Built for the Bags.fm ecosystem. No CS degree required.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch gap-6 w-full sm:w-auto font-mono text-sm uppercase tracking-wider relative z-20"
          >
            <button className="px-8 py-5 bg-white text-black font-bold hover:bg-guardian-blue hover:text-white transition-all flex items-center justify-center gap-3 border border-white hover:border-guardian-blue shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,68,255,0.6)] group">
              Initialize Scan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-8 py-5 bg-black border border-white/30 text-white hover:bg-white/5 hover:border-white/50 transition-all flex items-center justify-center gap-3 group overflow-hidden">
              <div className="flex items-center justify-center w-6 h-6 border border-white/30 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span className="group-hover:[text-shadow:2px_0_red,-2px_0_cyan] transition-all duration-300 tracking-widest text-[#e6e6e6]">
                Execute.Demo
              </span>
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="w-full md:w-[40%] relative mt-16 md:mt-0"
        >
           <HeroMockup />
           
           <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-white/20 -mt-12 -mr-12 pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-white/20 -mb-12 -ml-12 pointer-events-none"></div>
        </motion.div>

      </div>
      
      {/* Footer Scroller */}
      <div className="absolute bottom-0 inset-x-0 h-10 border-t border-white/20 bg-black flex items-center overflow-hidden font-mono text-[10px] text-white/50 whitespace-nowrap">
         <motion.div 
           className="flex gap-16 px-4"
           animate={{ x: [0, -1000] }}
           transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
         >
           <span>// ZERO WALLET EXPOSURE //</span>
           <span>// NATIVE INTEGRATION VIA BAGS.FM //</span>
           <span>// <span className="text-guardian-red">RUST VECTORS TRACED</span> //</span>
           <span>// SUB-10 SECOND ANALYSIS //</span>
           <span>// ZERO WALLET EXPOSURE //</span>
           <span>// NATIVE INTEGRATION VIA BAGS.FM //</span>
           <span>// <span className="text-guardian-red">RUST VECTORS TRACED</span> //</span>
           <span>// SUB-10 SECOND ANALYSIS //</span>
         </motion.div>
      </div>
    </section>
  );
};

const DataSection = () => {
  return (
    <section className="py-32 bg-black border-t border-white/10 relative">
      <div className="absolute right-0 top-0 w-1/3 h-full border-l border-white/10 pointer-events-none hidden lg:block opacity-50"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 relative z-10">
          <div className="mb-8 md:mb-0">
            <div className="font-mono text-guardian-red text-xs tracking-[0.2em] mb-4 flex items-center gap-2">
              <Hash className="w-3 h-3" />
              IDENTIFIED VECTORS
            </div>
            <h2 className="text-5xl md:text-7xl uppercase font-bold tracking-tighter leading-none mb-6">
              $3.2B Value <br /> 
              <span className="text-white/40">Extracted.</span>
            </h2>
          </div>
          
          <div className="max-w-md font-mono text-sm text-white/60 border-l border-white/20 pl-6 space-y-4">
            <p>01_ Most exploits are mathematically verifiable prior to execution.</p>
            <p>02_ Existing analytics output raw hexadecimal arrays and abstract charts.</p>
            <p className="text-white">03_ The human interface requires natural language decoding.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-white/20 font-mono text-sm relative z-10">
          <div className="p-12 border-b md:border-b-0 md:border-r border-white/20 hover:bg-white/5 transition-colors group">
            <div className="text-5xl font-bold mb-8 text-white/20 group-hover:text-white transition-colors">01.</div>
            <h3 className="text-2xl font-bold mb-4 uppercase">Raw Data overload</h3>
            <p className="text-white/50 leading-relaxed">Liquidity locks, holder concentration, mint authority configurations. Incomprehensible to standard retail users.</p>
          </div>
          <div className="p-12 border-b md:border-b-0 md:border-r border-white/20 hover:bg-white/5 transition-colors group">
            <div className="text-5xl font-bold mb-8 text-white/20 group-hover:text-guardian-amber transition-colors">02.</div>
            <h3 className="text-2xl font-bold mb-4 uppercase">Execution latency</h3>
            <p className="text-white/50 leading-relaxed">Value extraction occurs in under 60 seconds. Post-mortem charts provide zero preventative utility.</p>
          </div>
          <div className="p-12 hover:bg-white/5 transition-colors group">
            <div className="text-5xl font-bold mb-8 text-white/20 group-hover:text-guardian-red transition-colors">03.</div>
            <h3 className="text-2xl font-bold mb-4 uppercase">Cognitive friction</h3>
            <p className="text-white/50 leading-relaxed">Scanning infrastructure is engineered for developers. Guardian translates bytecode logic into actionable English.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <DataSection />
      </main>
    </div>
  );
}
