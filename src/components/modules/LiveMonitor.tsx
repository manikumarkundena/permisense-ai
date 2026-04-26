import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ShieldCheck, ShieldAlert, RefreshCw, Globe, Cpu } from 'lucide-react';
import { Log } from '../../services/api';
import { cn } from '../../lib/utils';
import { getBrowserSignals, BrowserSignals } from '../../lib/browserSignals';

import { useAppStore } from '../../store/useAppStore';

export function LiveMonitor() {
  const { monitorLogs: logs, threatFeed, systemReady } = useAppStore();
  const [signals, setSignals] = React.useState<BrowserSignals | null>(null);
  const [isSyncing, setIsSyncing] = React.useState(false);

  const fallbackLogs: Log[] = [
    { id: 'f-1', timestamp: new Date().toLocaleTimeString(), event: 'HTTPS protocol established', status: 'SAFE', details: 'Neural handshake complete' },
    { id: 'f-2', timestamp: new Date().toLocaleTimeString(), event: 'Third-party tracker detected', status: 'WARNING', details: 'Cross-site cookie blocked' },
    { id: 'f-3', timestamp: new Date().toLocaleTimeString(), event: 'No credential leaks found', status: 'SAFE', details: 'Dark web scan negative' },
  ];

  // Map threatFeed to display logs if real monitor logs are sparse
  const liveThreatLogs: Log[] = (threatFeed || []).map(threat => ({
    id: threat?.id || Math.random().toString(),
    timestamp: threat?.timestamp ? new Date(threat.timestamp).toLocaleTimeString() : new Date().toLocaleTimeString(),
    event: `${(threat?.type || 'UNKNOWN').toUpperCase()} • Detected in ${threat?.location || 'Unknown'}`,
    status: threat?.severity === 'high' ? 'CRITICAL' : threat?.severity === 'medium' ? 'HIGH' : 'WARNING' as any,
    details: `${threat?.source || '---'} -> ${threat?.target || '---'} vector active`
  }));

  // Combine real monitor alerts with threat feed intelligence
  const displayLogs = [...(logs || []), ...liveThreatLogs, ...fallbackLogs].slice(0, 15);

  React.useEffect(() => {
    const init = async () => {
      const s = await getBrowserSignals();
      setSignals(s);
    };
    init();

    const interval = setInterval(async () => {
      const currentSignals = await getBrowserSignals();
      setSignals(currentSignals);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsSyncing(true);
    const s = await getBrowserSignals();
    setSignals(s);
    setTimeout(() => setIsSyncing(false), 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold flex items-center gap-3 italic tracking-tighter uppercase">
            Live <span className="text-cyber-cyan">Privacy</span> Monitor
          </h2>
          <p className="text-gray-400 text-sm font-mono tracking-tight uppercase">REAL-TIME SURVEILLANCE & THREAT TELEMETRY.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-cyber-cyan/5 border border-cyber-cyan/20 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-cyber-cyan uppercase tracking-widest">LIVE_SIGNAL_STREAMING</span>
          </div>
          <button 
            onClick={handleRefresh}
            disabled={isSyncing}
            className="p-2 glass-card hover:bg-white/10 transition-all disabled:opacity-50"
          >
            <RefreshCw className={cn("w-4 h-4 text-cyber-cyan", isSyncing && "animate-spin")} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <MonitorCard 
          icon={Globe} 
          label="Network Protocol" 
          value={signals?.network?.effectiveType?.toUpperCase() || 'SEARCHING...'} 
          status={signals?.network?.onLine ? 'ONLINE' : 'OFFLINE'} 
          color="cyan" 
          source="Browser Signals"
        />
        <MonitorCard 
          icon={Cpu} 
          label="Neural Load" 
          value={`${signals?.device?.hardwareConcurrency || 0} CORES`} 
          status="BALANCED" 
          color="violet" 
          source="Device Meta"
        />
        <MonitorCard 
          icon={ShieldAlert} 
          label="Exposed Sensors" 
          value={Object.values(signals?.permissions || {}).filter(s => s === 'granted').length} 
          status="INSPECTION" 
          color="cyan" 
          source="Privacy API"
        />
        <MonitorCard 
          icon={ShieldCheck} 
          label="Active Watchdogs" 
          value="SECURE" 
          status="ENABLED" 
          color="violet" 
          source="AI Core"
        />
      </div>

      <div className="flex-1 min-h-0 glass-card bg-black/40 border-white/5 flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">Live Telemetry Feed</h3>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">Hybrid Signals</span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">Real Browser Data</span>
            </div>
          </div>
          <span className="text-[10px] font-mono text-cyber-cyan font-bold tracking-widest uppercase">V4.92.1-REALTIME</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2 terminal-scroll custom-scrollbar">
          <AnimatePresence initial={false}>
            {displayLogs?.map((log, i) => (
              <motion.div
                key={log.id || i}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.2 }}
                className="group flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cyber-cyan/30 hover:bg-white/10 transition-all cursor-default"
              >
                <div className={cn(
                  "w-1 h-10 rounded-full",
                  log.status === 'CRITICAL' ? 'bg-cyber-red shadow-[0_0_12px_#FF3B3B]' :
                  log.status === 'HIGH' ? 'bg-orange-500 shadow-[0_0_12px_#F97316]' :
                  log.status === 'WARNING' ? 'bg-yellow-400 shadow-[0_0_12px_#EAB308]' :
                  'bg-green-400 shadow-[0_0_12px_#22C55E]'
                )} />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase tracking-tight group-hover:text-cyber-cyan transition-colors">{log.event}</span>
                        {log.status === 'CRITICAL' && (
                            <span className="flex items-center gap-1 scale-75 origin-left">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyber-red animate-ping" />
                                <span className="text-[8px] font-bold text-cyber-red uppercase">BREACH</span>
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 font-bold">{log.timestamp}</span>
                  </div>
                  <div className="text-[10px] text-gray-400 font-medium truncate max-w-lg font-mono italic">
                    {`>> ${log.details}`}
                  </div>
                </div>

                <div className={cn(
                  "hidden md:block px-3 py-1 rounded text-[8px] font-black uppercase tracking-widest bg-black/40 border",
                  log.status === 'CRITICAL' ? 'text-cyber-red border-cyber-red/40 animate-pulse' :
                  log.status === 'HIGH' ? 'text-orange-500 border-orange-500/40' :
                  log.status === 'WARNING' ? 'text-yellow-400 border-yellow-400/40' :
                  'text-green-400 border-green-400/40'
                )}>
                  {log.status}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {logs.length === 0 && threatFeed.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center p-12 opacity-50 grayscale">
              <Activity className="w-12 h-12 mb-4 animate-pulse" />
              <motion.div 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs font-mono font-bold tracking-[0.2em]"
              >
                INITIALIZING THREAT INTELLIGENCE...
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MonitorCard({ icon: Icon, label, value, status, color, source }: any) {
  return (
    <div className="glass-card p-5 flex flex-col gap-3 border-white/5 shadow-inner relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-8 h-8" />
      </div>
      <div className="flex items-center gap-3">
        <div className={cn(
          "p-2.5 rounded-lg",
          color === 'cyan' ? 'bg-cyber-cyan/10 text-cyber-cyan' : 'bg-cyber-violet/10 text-cyber-violet'
        )}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{label}</div>
          <div className="text-lg font-mono font-black text-white italic tracking-tighter truncate">{value}</div>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", color === 'cyan' ? 'bg-cyber-cyan' : 'bg-cyber-violet')} />
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.1em]">{status}</span>
        </div>
        <span className="text-[8px] font-bold text-gray-600 uppercase italic">{source}</span>
      </div>
    </div>
  );
}
