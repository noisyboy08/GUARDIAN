import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Scanner from './pages/Scanner';
import Dashboard from './pages/Dashboard';
import AICompanion from './pages/AICompanion';
import ThreatNet from './pages/ThreatNet';
import FeatureScanner  from './pages/features/FeatureScanner';
import FeatureVault    from './pages/features/FeatureVault';
import FeatureAI       from './pages/features/FeatureAI';
import FeatureNetwork  from './pages/features/FeatureNetwork';
import FeaturePerimeter from './pages/features/FeaturePerimeter';
import FeatureBot      from './pages/features/FeatureBot';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <LenisProvider>
        <ScrollToTop />
        <div style={{ background: '#080808', minHeight: '100vh', color: '#ffffff' }}>
          <Navbar />
          <Routes>
            <Route path="/"                       element={<Home />} />
            <Route path="/scanner"                element={<Scanner />} />
            <Route path="/dashboard"              element={<Dashboard />} />
            <Route path="/ai"                     element={<AICompanion />} />
            <Route path="/network"                element={<ThreatNet />} />
            {/* Feature detail pages */}
            <Route path="/features/scanner"       element={<FeatureScanner />} />
            <Route path="/features/vault"         element={<FeatureVault />} />
            <Route path="/features/ai"            element={<FeatureAI />} />
            <Route path="/features/network"       element={<FeatureNetwork />} />
            <Route path="/features/perimeter"     element={<FeaturePerimeter />} />
            <Route path="/features/bot"           element={<FeatureBot />} />
            <Route path="*"                       element={<Home />} />
          </Routes>
        </div>
      </LenisProvider>
    </Router>
  );
}
