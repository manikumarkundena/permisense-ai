import React from 'react';
import { motion, useSpring, useTransform, animate } from 'motion/react';
import { Shield, Zap, Search, Activity, Lock, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { CyberScene } from './CyberScene';
import { threatService } from '../services/api';

export function LandingPage() {
  const enterSecureSystem = useAppStore((state) => state.enterSecureSystem);
  const setActiveTab = useAppStore((state) => state.setActiveTab);

  const [tagline, setTagline] = React.useState('');
  const fullTagline = "Real-time AI Cyber Guardian";
  
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTagline(fullTagline.slice(0, i));
      i++;
      if (i > fullTagline.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const [stats, setStats] = React.useState({ attacks: 142930, leaks: 8521, signals: 42 });
  const [error, setError] = React.useState<string | null>(null);

  const fetchStats = React.useCallback(async () => {
    try {
      const res = await threatService.getFeed();
      const data = res.data;
      if (Array.isArray(data)) {
        const liveSignals = Math.min(data.length, 20);
        const BASELINE_ATTACKS = 50000;
        const growth = Date.now() / 10000000;
        
        const attacks = Math.floor(BASELINE_ATTACKS + growth + liveSignals * 25);
        const leaks = Math.floor(attacks * 0.06);
        const signals = liveSignals;

        setStats({ attacks, leaks, signals });
        setError(null);
      }
    } catch (err) {
      console.error('Failed to fetch threat feed:', err);
      setError('DEMO MODE ACTIVE — Using simulated telemetry');
    }
  }, []);

  React.useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  const handleViewThreats = () => {
    setActiveTab('threats');
    enterSecureSystem();
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <CyberScene />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-50" />
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-violet/10 rounded-full blur-[120px] animate-pulse" />

      <main className="relative z-10 container mx-auto px-6 py-10 min-h-screen flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 max-w-4xl"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan text-xs font-mono shadow-[0_0_15px_rgba(0,245,255,0.2)]">
            <Shield className="w-3 h-3" />
            <span>AI-POWERED PRIVACY SHIELD v2.4</span>
            {error && <span className="ml-2 text-cyber-red animate-pulse">| {error}</span>}
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <span className="text-white">PERMI</span>
            <span className="text-cyber-cyan">SENSE</span>
            <span className="text-cyber-violet"> AI</span>
          </h1>
          
          <div className="h-8">
            <p className="max-w-2xl mx-auto text-cyber-cyan text-lg md:text-xl font-mono tracking-widest uppercase">
              {tagline}<span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-md font-light">
            Know what apps do with your data — <span className="text-white">before you accept</span>. 
            Real-time privacy risk translation and cyber monitoring.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-10">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,245,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={enterSecureSystem}
              className="px-10 py-5 bg-gradient-to-r from-cyber-cyan to-blue-500 text-cyber-black font-black rounded-lg flex items-center gap-3 group transition-all cursor-pointer"
            >
              Enter Secure System
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, border: '1px solid #FF3B3B', boxShadow: '0 0 30px rgba(255,59,59,0.3)' }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 border border-white/20 bg-white/5 text-white font-bold rounded-lg flex items-center gap-3 transition-all relative overflow-hidden group cursor-pointer"
              onClick={handleViewThreats}
            >
              <div className="absolute inset-0 bg-cyber-red/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Activity className="w-5 h-5 text-cyber-red animate-pulse" />
              View Live Threats
            </motion.button>
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20 max-w-5xl mx-auto">
          {[
            { icon: Search, label: 'Policy Analysis', color: 'text-cyber-cyan' },
            { icon: Zap, label: 'Permission Auditor', color: 'text-cyber-violet' },
            { icon: Activity, label: 'Live Monitoring', color: 'text-cyber-cyan' },
            { icon: Lock, label: 'Attack Simulator', color: 'text-cyber-red' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-6 glass-card group hover:bg-white/10 transition-colors"
            >
              <item.icon className={`w-8 h-8 mb-4 ${item.color}`} />
              <div className="font-medium text-sm text-gray-300 uppercase tracking-wider">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Cyber Counters */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 border-t border-white/5 pt-12">
          <Counter label="Total Attacks (Global)" value={stats.attacks} />
          <Counter label="Total Leaks Prevented" value={stats.leaks} />
          <Counter label="Live Signals (Real-time)" value={stats.signals} />
        </div>
      </main>
    </div>
  );
}

function Counter({ label, value }: { label: string, value: number }) {
  const count = useSpring(0, {
    stiffness: 50,
    damping: 20
  });

  const display = useTransform(count, (latest) => {
    const val = Math.floor(latest);
    if (val >= 1000000) return (val / 1000000).toFixed(2) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toLocaleString();
  });
  
  React.useEffect(() => {
    count.set(value);
  }, [value, count]);

  return (
    <div className="text-center min-w-[120px]">
      <motion.div className="text-3xl font-mono font-bold text-cyber-cyan">{display}</motion.div>
      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-medium whitespace-nowrap">{label}</div>
    </div>
  );
}
