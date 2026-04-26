import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ShieldAlert, Globe, ExternalLink, Skull, Lock, ArrowRight } from 'lucide-react';
import { ThreatMap } from './ThreatMap';
import { cn } from '../../lib/utils';

interface MalwareApp {
  name: string;
  score: number;
  abuses: string[];
  description: string;
  downloads: string;
}

const MALWARE_APPS: MalwareApp[] = [
  {
    name: 'Fake VPN Pro+',
    score: 9.4,
    abuses: ['Data Exfiltration', 'Traffic Injection', 'Background Recording'],
    description: 'Intercepts SSL traffic and ships browsing history to offshore servers.',
    downloads: '100K+'
  },
  {
    name: 'WhatsApp Clone',
    score: 4.8,
    abuses: ['Contact Scraping', 'SMS Interception', 'Hidden Camera'],
    description: 'Disguised as a modded messaging app. Mirrors all private chats to unauthorized clouds.',
    downloads: '50K+'
  },
  {
    name: 'Battery Booster X',
    score: 7.2,
    abuses: ['Permission Escalation', 'Ad Injection', 'Location Tracking'],
    description: 'Promises power saving but runs heavy background tasks for crypto mining.',
    downloads: '1M+'
  },
  {
    name: 'System Optimizer',
    score: 8.1,
    abuses: ['Keylogging', 'Screen Capture', 'Root Access Attempt'],
    description: 'Requests deep system permissions to "clean files" while logging keystrokes.',
    downloads: '250K+'
  }
];

const DESKTOP_APPS: MalwareApp[] = [
  {
    name: 'CloudSync.exe',
    score: 8.9,
    abuses: ['Remote Code Execution', 'Registry Modification', 'Screen Scraping'],
    description: 'Bypasses UAC to gain admin privileges and installs a persistent backdoor.',
    downloads: '150K+'
  },
  {
    name: 'GamePatch_v4.msi',
    score: 2.2,
    abuses: ['Credential Harvesting', 'Keylogging', 'Crypto Clipping'],
    description: 'Scans browser profile files for saved credentials while claiming to optimize frames.',
    downloads: '20K+'
  },
  {
    name: 'PDF Reader Lite',
    score: 7.5,
    abuses: ['Zero-day Exploit', 'File Exfiltration', 'Network Scanning'],
    description: 'Leverages vulnerabilities in common engines to execute code on file open.',
    downloads: '500K+'
  },
  {
    name: 'Browser Booster',
    score: 5.8,
    abuses: ['Ad Injection', 'Extension Hijacking', 'Profile Scraping'],
    description: 'Modifies shortcuts to force search hijacking and injects hidden tracking scripts.',
    downloads: '1.2M+'
  }
];

const THREAT_LOGS = [
  { text: 'Phishing attempt blocked – India', detail: 'URL Vector: login-secure.cn', type: 'critical' },
  { text: 'Suspicious app detected – USA', detail: 'App: "PhotoFilter Pro"', type: 'warning' },
  { text: 'Policy anomaly – Germany', detail: 'Change: Force location tracking', type: 'info' },
  { text: 'Data exfiltration stopped – Japan', detail: 'Destination: 192.168.4.12', type: 'critical' },
  { text: 'Unfair clause flagged – UK', detail: 'Infinite retention period', type: 'warning' },
  { text: 'Malicious payload dropped – Russia', detail: 'Vector: SVG-Polyfill exploit', type: 'critical' }
];

import { useAppStore } from '../../store/useAppStore';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export const LiveThreats: React.FC = () => {
  const { threatFeed } = useAppStore();
  const [selectedApp, setSelectedApp] = React.useState<MalwareApp | null>(null);
  const [deviceType, setDeviceType] = React.useState<'mobile' | 'desktop'>('mobile');
  const threatLevel = useAppStore(state => state.threatLevel);

  // Task 3: Meaningful toggle
  const displayedApps = deviceType === 'mobile' ? MALWARE_APPS : DESKTOP_APPS;
  const metrics = deviceType === 'mobile' 
    ? { primary: 'APKS_SCANNED', count: 1240, secondary: 'PERM_BLOAT' }
    : { primary: 'PROCS_AUDITED', count: 8520, secondary: 'EXE_HOOKS' };

  const getRiskStyles = (score: number) => {
    if (score >= 7.0) return "text-cyber-red border-cyber-red/30 bg-cyber-red/5 shadow-[0_0_20px_rgba(255,59,59,0.1)] group-hover:border-cyber-red/60 group-hover:shadow-[0_0_30px_rgba(255,59,59,0.2)]";
    if (score >= 3.0) return "text-yellow-400 border-yellow-500/30 bg-yellow-500/5 shadow-[0_0_20px_rgba(250,204,21,0.1)] group-hover:border-yellow-500/60 group-hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]";
    return "text-green-500 border-green-500/30 bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.1)] group-hover:border-green-500/60 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]";
  };

  const getRiskColor = (score: number) => {
    if (score >= 7.0) return "text-cyber-red";
    if (score >= 3.0) return "text-yellow-400";
    return "text-green-500";
  };

  const getRiskBg = (score: number) => {
    if (score >= 7.0) return "bg-cyber-red";
    if (score >= 3.0) return "bg-yellow-400";
    return "bg-green-500";
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Globe className="w-6 h-6 text-cyber-cyan" />
            <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">
              Global <span className="text-cyber-cyan">Threat</span> Intel
            </h1>
          </div>
          <p className="text-gray-500 font-mono text-[10px] tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
            🌐 SIMULATED REAL-TIME THREAT INTELLIGENCE SYSTEM
          </p>
        </div>
        <div className="hidden md:flex items-center gap-6 p-4 glass-card border border-white/5">
          <div className="text-right">
             <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{metrics.primary}</div>
             <div className="text-xl font-mono text-white font-black">
                <AnimatedCounter value={metrics.count + Math.floor(Math.random() * 50)} />
             </div>
          </div>
          <div className="w-[1px] h-10 bg-white/10" />
          <div className="text-right">
             <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{metrics.secondary}</div>
             <div className="text-xl font-mono text-cyber-red font-black">
                {(threatLevel / (deviceType === 'mobile' ? 10 : 8)).toFixed(1)}
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Map */}
        <div className="lg:col-span-8 h-[600px]">
          <ThreatMap />
        </div>

        {/* Live Feed */}
        <div className="lg:col-span-4 flex flex-col h-[600px] gap-4">
          <div className="glass-card flex-1 p-6 border border-white/5 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black text-cyber-cyan uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4" /> Live Feed
              </h3>
              <div className="px-2 py-0.5 rounded bg-cyber-cyan/10 text-cyber-cyan text-[8px] font-black uppercase">Sync Active</div>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
              <AnimatePresence initial={false}>
                {threatFeed?.length > 0 ? (
                  threatFeed.map((threat, i) => (
                    <motion.div
                      key={threat?.id || i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: 'spring', damping: 20 }}
                      className="p-3 bg-white/[0.02] border border-white/5 rounded-lg hover:bg-white/[0.04] transition-colors group cursor-default"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className={cn(
                          "text-[10px] font-black uppercase",
                          threat?.severity === 'high' ? 'text-cyber-red' : threat?.severity === 'medium' ? 'text-yellow-400' : 'text-cyber-cyan'
                        )}>{(threat?.type || 'UNKNOWN').toUpperCase()}: Detected from {threat?.location || 'Unknown'}</span>
                        <span className="text-[8px] text-gray-500 font-mono">
                          {threat?.timestamp ? new Date(threat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                        </span>
                      </div>
                        <p className="text-[10px] text-gray-500 truncate">{"->"} {threat?.target || '---'}</p>
                    </motion.div>
                  ))
                ) : (
                  <div className="h-full flex items-center justify-center text-xs opacity-20 italic">Awaiting threat signal...</div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="glass-card p-6 border border-white/5 space-y-4">
            <h3 className="text-xs font-black text-cyber-violet uppercase tracking-widest flex items-center gap-2">
               <ShieldAlert className="w-4 h-4" /> Risk Vectors
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Unfair Data Sharing', value: '88%', trend: 'up' },
                { label: 'Hidden Tracking', value: '62%', trend: 'down' },
                { label: 'Indefinite Retention', value: '45%', trend: 'up' },
              ].map((v, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-bold">{v.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-black text-white">{v.value}</span>
                    <div className={cn(
                      "w-1 h-1 rounded-full",
                      v.trend === 'up' ? 'bg-cyber-red animate-pulse' : 'bg-green-500'
                    )} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Malware Apps Panel */}
        <div className="lg:col-span-12">
          <div className="glass-card p-8 border border-white/5">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
                  <Skull className="w-6 h-6 text-cyber-red" />
                  Trending <span className="text-cyber-red">Threat</span> Vectors
                </h2>
                <p className="text-[10px] text-gray-500 font-mono mt-1">APPLICATIONS EXHIBITING HIGH-RISK PERMISSION PROFILES</p>
              </div>
              <div className="hidden sm:flex p-1 bg-white/5 rounded-lg border border-white/5">
                <button 
                  onClick={() => setDeviceType('mobile')}
                  className={cn(
                    "px-4 py-1.5 text-[10px] font-black uppercase transition-all duration-300 rounded-md",
                    deviceType === 'mobile' 
                      ? "text-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_15px_rgba(0,245,255,0.2)]" 
                      : "text-gray-500 hover:text-white"
                  )}
                >
                  Mobile
                </button>
                <button 
                  onClick={() => setDeviceType('desktop')}
                  className={cn(
                    "px-4 py-1.5 text-[10px] font-black uppercase transition-all duration-300 rounded-md",
                    deviceType === 'desktop' 
                      ? "text-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_15px_rgba(0,245,255,0.2)]" 
                      : "text-gray-500 hover:text-white"
                  )}
                >
                  Desktop
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {displayedApps.map((app, i) => (
                  <motion.div
                    key={`${deviceType}-${app.name}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedApp(app)}
                    className={cn(
                      "p-6 border rounded-2xl transition-all group cursor-pointer relative overflow-hidden",
                      getRiskStyles(app.score)
                    )}
                  >
                    <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-black border backdrop-blur-md",
                        app.score >= 8.5 ? "bg-cyber-red/10 border-cyber-red/20 text-cyber-red" :
                        app.score >= 5.0 ? "bg-yellow-400/10 border-yellow-400/20 text-yellow-400" :
                        "bg-green-500/10 border-green-500/20 text-green-500"
                      )}>
                        {app.name[0]}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors line-clamp-1">{app.name}</h4>
                        <p className="text-[10px] text-gray-500 font-mono tracking-tighter">{app.downloads} installs</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Risk Score</span>
                          <span className={cn("text-sm font-mono font-black", getRiskColor(app.score))}>{app.score}</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${app.score * 10}%` }}
                            className={cn("h-full transition-all duration-1000", getRiskBg(app.score))}
                            style={{ boxShadow: `0 0 10px ${app.score >= 8.5 ? '#FF3B3B' : app.score >= 5.0 ? '#FACC15' : '#22C55E'}` }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {app.abuses.slice(0, 2).map((a, j) => (
                          <span key={j} className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-white/5 text-gray-500 border border-white/5 group-hover:border-white/10 transition-colors">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Modal - Threat Details */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedApp(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0A0F19] border border-white/10 rounded-3xl shadow-[0_40px_80px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="p-8 sm:p-12 space-y-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-cyber-red/10 flex items-center justify-center text-3xl text-cyber-red font-black border border-cyber-red/20 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
                      {selectedApp.name[0]}
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">{selectedApp.name}</h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="px-2 py-0.5 rounded bg-cyber-red/10 text-cyber-red text-[10px] font-black uppercase tracking-widest border border-cyber-red/20">MALWARE DETECTED</span>
                        <span className="text-gray-500 text-[10px] font-mono">{selectedApp.downloads} Dwnlds</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedApp(null)}
                    className="p-2 text-gray-500 hover:text-white transition-colors"
                  >
                    <Lock className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-gray-400 text-lg leading-relaxed italic border-l-2 border-cyber-red/30 pl-6">
                  "{selectedApp.description}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Permissions Abused</h4>
                    <div className="space-y-2">
                       {selectedApp?.abuses?.map((a, i) => (
                         <div key={i} className="flex items-center gap-3 py-2 px-3 bg-white/5 rounded-lg border border-white/5 group">
                           <div className="w-1 h-1 rounded-full bg-cyber-red group-hover:scale-150 transition-transform" />
                           <span className="text-xs text-gray-300 font-bold uppercase tracking-tight">{a}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Risk Analysis</h4>
                    <div className="p-6 bg-cyber-red/5 border border-cyber-red/20 rounded-2xl flex flex-col items-center justify-center text-center">
                       <span className="text-5xl font-mono font-black text-cyber-red mb-2">{selectedApp.score}</span>
                       <span className="text-[10px] text-cyber-red/60 uppercase font-black tracking-widest">CRITICAL SCORE</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex justify-end">
                   <button 
                    onClick={() => setSelectedApp(null)}
                    className="px-8 py-3 bg-cyber-red text-white font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_30px_rgba(255,59,59,0.4)] transition-all flex items-center gap-3"
                   >
                     Quarantine App <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
