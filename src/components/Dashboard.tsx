import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Search, 
  Zap, 
  Activity, 
  Settings, 
  ShieldAlert, 
  LogOut, 
  Menu, 
  X,
  User,
  History,
  Bell
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn, getRiskStyles, getRiskColor, getRiskLevel } from '../lib/utils';
import { toast } from 'sonner';
import { AnimatedCounter } from './ui/AnimatedCounter';

// Dashboard Views (to be implemented next)
import { PolicyAnalyzer } from './modules/PolicyAnalyzer';
import { PermissionAnalyzer } from './modules/PermissionAnalyzer';
import { AttackSimulator } from './modules/AttackSimulator';
import { LiveMonitor } from './modules/LiveMonitor';
import { LiveThreats } from './modules/LiveThreats';

import { useRealtimeMonitor } from '../hooks/useRealtimeMonitor';

export function Dashboard() {
  const activeTab = useAppStore(state => state.activeTab);
  const setActiveTab = useAppStore(state => state.setActiveTab);
  const isSidebarCollapsed = useAppStore(state => state.isSidebarCollapsed);
  const setSidebarCollapsed = useAppStore(state => state.setSidebarCollapsed);
  const leaveSecureSystem = useAppStore(state => state.leaveSecureSystem);
  const { threatLevel, finalRiskScore, riskLevel, systemReady, initStatus } = useAppStore();
  
  // Launch Realtime Engine
  useRealtimeMonitor();
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const [hasUnread, setHasUnread] = React.useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  const handleOpenNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    if (!isNotificationsOpen) {
      setHasUnread(false);
    }
  };

  const handleMarkAllRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasUnread(false);
    toast.success("All notifications marked as read");
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'threats', icon: Globe, label: 'Live Threats' },
    { id: 'policy', icon: Search, label: 'Policy Analyzer' },
    { id: 'permissions', icon: Zap, label: 'Permissions' },
    { id: 'monitor', icon: Activity, label: 'Live Monitor' },
    { id: 'simulator', icon: ShieldAlert, label: 'Simulator' },
  ];

  return (
    <div className="flex h-screen bg-cyber-black text-white overflow-hidden">
      {!systemReady && (
        <div className="fixed inset-0 z-[100] bg-cyber-black flex flex-col items-center justify-center p-8 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05)_0%,transparent_70%)]" />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-10 space-y-8 max-w-md w-full"
          >
            <div className="relative w-32 h-32 mx-auto">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-cyber-cyan shadow-[0_0_20px_#00F5FF]"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border-b-2 border-l-2 border-cyber-violet shadow-[0_0_20px_#7B61FF]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldAlert className="w-12 h-12 text-cyber-cyan" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-black italic tracking-tighter uppercase">
                Initializing <span className="text-cyber-cyan">Neural</span> Kernel
              </h1>
              <div className="flex flex-col items-center gap-2">
                <div className="h-1.5 w-64 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    className="h-full bg-cyber-cyan shadow-[0_0_10px_#00F5FF]"
                    animate={{ 
                      x: [-256, 256],
                      width: ['20%', '80%', '20%']
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <motion.p 
                  key={initStatus}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] font-mono text-cyber-cyan font-black tracking-[0.3em] h-4"
                >
                  {initStatus}
                </motion.p>
              </div>
            </div>

            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Establishing secure handshake with adversarial baseline and generating privacy threat models.
            </p>
          </motion.div>
        </div>
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarCollapsed ? 80 : 260 }}
        className="relative border-r border-white/5 flex flex-col z-20 bg-cyber-black/50 backdrop-blur-xl"
      >
        <button 
          onClick={leaveSecureSystem}
          className="h-16 flex items-center px-6 border-b border-white/5 hover:bg-white/5 transition-all group cursor-pointer"
        >
          <ShieldAlert className="w-8 h-8 text-cyber-cyan group-hover:drop-shadow-[0_0_8px_#00F5FF]" />
          {!isSidebarCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="ml-3 font-extrabold tracking-tighter text-xl"
            >
              PERMI<span className="text-cyber-cyan">SENSE</span>
            </motion.span>
          )}
        </button>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden",
                activeTab === item.id 
                  ? "bg-cyber-cyan text-cyber-black font-extrabold shadow-[0_0_25px_rgba(0,245,255,0.4)]" 
                  : "text-gray-400 hover:text-white hover:bg-white/5 hover:translate-x-1"
              )}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute inset-0 bg-cyber-cyan z-0"
                />
              )}
              <item.icon className={cn("w-5 h-5 relative z-10", activeTab === item.id ? "stroke-[3px]" : "group-hover:text-cyber-cyan")} />
              {!isSidebarCollapsed && (
                <span className="text-sm font-bold tracking-tight grow text-left relative z-10">{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-400"
          >
            {isSidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TopBar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 md:px-8 bg-cyber-black/40 backdrop-blur-md z-30 relative">
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-cyber-cyan/5 rounded-full border border-cyber-cyan/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan"></span>
              </span>
              <span className="text-[10px] font-black font-mono text-cyber-cyan tracking-[0.1em] uppercase animate-pulse">● LIVE SIGNAL STREAMING</span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[8px] font-black font-mono text-green-500 tracking-[0.1em] uppercase">REAL-TIME DATA • Backend Connected</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4 px-4 py-2 bg-white/5 rounded-lg border border-white/10 shadow-inner">
               <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Risk Level</div>
               <div className="flex items-center gap-2">
                  <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${finalRiskScore}%` }}
                        className={cn(
                          "h-full transition-colors duration-500",
                          finalRiskScore >= 70 ? "bg-cyber-red shadow-[0_0_10px_#FF3B3B]" : finalRiskScore >= 30 ? "bg-yellow-400" : "bg-cyber-cyan"
                        )} 
                     />
                  </div>
                  <span className={cn(
                    "text-xs font-mono font-bold",
                    riskLevel === 'CRITICAL' ? "text-cyber-red animate-pulse" :
                    riskLevel === 'HIGH' ? "text-cyber-red" : 
                    riskLevel === 'MEDIUM' ? "text-yellow-400" : "text-cyber-cyan"
                  )}>
                    <AnimatedCounter value={finalRiskScore} />
                  </span>
               </div>
            </div>

            <div className="relative">
              <button 
                onClick={handleOpenNotifications}
                className="text-gray-400 hover:text-white relative group p-2 rounded-full hover:bg-white/5 transition-all cursor-pointer"
              >
                <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {hasUnread && !isNotificationsOpen && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyber-red rounded-full border border-cyber-black animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {(isNotificationsOpen || isUserMenuOpen) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[40] bg-black/60 backdrop-blur-[2px]"
                    onClick={() => {
                      setIsNotificationsOpen(false);
                      setIsUserMenuOpen(false);
                    }}
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute right-0 mt-3 w-80 bg-[#0A0F19] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] z-[999] overflow-hidden rounded-xl"
                  >
                    <div className="px-5 py-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-cyber-cyan italic">Kernel Notifications</h3>
                      <button 
                        onClick={handleMarkAllRead}
                        className="text-[10px] text-gray-500 hover:text-white transition-colors cursor-pointer font-bold"
                      >
                        Mark All Read
                      </button>
                    </div>
                    <div className="max-h-[350px] overflow-y-auto custom-scrollbar p-2 space-y-1">
                      {[
                        { title: 'Suspicious Login', desc: 'Anomalous attempt from unknown device', time: '2m ago', type: 'warning', icon: User },
                        { title: 'Policy Update', desc: 'Privacy protocols recalibrated for Cloud_Srv', time: '15m ago', type: 'info', icon: ShieldAlert },
                        { title: 'Threat Blocked', desc: 'Neural firewall blocked active DDoS vector', time: '1h ago', type: 'critical', icon: Activity },
                        { title: 'System Secure', desc: 'Routine scan complete. All modules operational.', time: '3h ago', type: 'safe', icon: Activity }
                      ].map((n, i) => (
                        <div key={i} className="px-4 py-3 rounded-lg hover:bg-white/[0.05] transition-all group cursor-pointer border border-transparent hover:border-white/5 flex items-start gap-4">
                          <div className={cn(
                            "mt-1 p-2 rounded-md",
                            n.type === 'critical' ? 'bg-cyber-red/10 text-cyber-red' : 
                            n.type === 'warning' ? 'bg-yellow-400/10 text-yellow-400' : 
                            n.type === 'safe' ? 'bg-green-400/10 text-green-400' : 'bg-cyber-cyan/10 text-cyber-cyan'
                          )}>
                            <n.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <span className={cn(
                                "text-xs font-black uppercase tracking-tight",
                                n.type === 'critical' ? 'text-cyber-red' : 
                                n.type === 'warning' ? 'text-yellow-400' : 
                                n.type === 'safe' ? 'text-green-400' : 'text-cyber-cyan'
                              )}>{n.title}</span>
                              <span className="text-[9px] text-gray-500 font-mono">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-gray-400 leading-relaxed font-medium">{n.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-white/5 bg-white/[0.01]">
                      <button 
                        onClick={() => {
                          setIsNotificationsOpen(false);
                          setActiveTab('monitor');
                        }}
                        className="w-full py-2.5 text-[10px] uppercase font-bold text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/20 rounded-lg hover:bg-cyber-cyan/10 transition-all text-center tracking-[0.2em] cursor-pointer"
                      >
                        Launch Monitor Console
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-3 group px-2 py-1 rounded-full hover:bg-white/5 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyber-cyan to-cyber-violet p-[1.5px] group-hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all">
                  <div className="w-full h-full rounded-full bg-cyber-black flex items-center justify-center text-xs font-bold text-cyber-cyan">
                    DU
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors hidden sm:block">Demo User</span>
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-72 bg-[#0A0F19]/95 backdrop-blur-xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] z-[50] overflow-hidden rounded-[14px]"
                  >
                    <div className="px-6 py-5 border-b border-white/10 bg-white/5">
                      <div className="flex items-center gap-4 mb-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyber-cyan to-cyber-violet p-[2px] shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                          <div className="w-full h-full rounded-full bg-cyber-black flex items-center justify-center text-cyber-cyan border border-white/10 font-black">
                            DU
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-black tracking-tight text-white uppercase italic">Demo User</p>
                          <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">Authenticated</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 space-y-1">
                      <div className="px-4 py-3 bg-cyber-black/40 rounded-xl border border-white/5 mb-2">
                        <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">Internal Pulse</div>
                        <div className="flex items-center justify-between">
                           <span className="text-xl font-mono font-black text-cyber-cyan">{100 - threatLevel}%</span>
                           <span className="text-[10px] text-cyber-cyan/60 uppercase font-bold">Resilience</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setIsSettingsOpen(true);
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all group rounded-lg border border-transparent hover:border-white/5"
                      >
                        <Settings className="w-4 h-4 group-hover:rotate-45 transition-transform text-cyber-cyan" /> 
                        <span className="grow text-left font-bold tracking-tight">System Settings</span>
                        <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/10 text-gray-500 font-mono">v2.4</span>
                      </button>
                      <button 
                        onClick={() => {
                          toast.info("Opening system history logs...", {
                              description: "Feature coming soon in the next kernel patch."
                          });
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all group rounded-lg border border-transparent hover:border-white/5"
                      >
                        <History className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-cyber-violet" /> 
                        <span className="grow text-left font-bold tracking-tight">Audit Logs</span>
                      </button>
                    </div>

                    <div className="px-3 pb-3">
                      <button 
                        onClick={() => {
                          toast.success("Disconnected from Secure System");
                          leaveSecureSystem();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-cyber-red bg-cyber-red/5 border border-cyber-red/20 rounded-xl hover:bg-cyber-red/10 transition-all group"
                      >
                        <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> 
                        <span className="grow text-left font-black uppercase tracking-widest">Terminate Session</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto h-full"
            >
              {activeTab === 'dashboard' && <DashboardOverview setActiveTab={setActiveTab} />}
              {activeTab === 'threats' && <LiveThreats />}
              {activeTab === 'policy' && <PolicyAnalyzer />}
              {activeTab === 'permissions' && <PermissionAnalyzer />}
              {activeTab === 'monitor' && <LiveMonitor />}
              {activeTab === 'simulator' && <AttackSimulator />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-md w-full glass-card p-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-cyber-violet/20 flex items-center justify-center mx-auto mb-6">
                <Settings className="w-8 h-8 text-cyber-violet" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Settings</h3>
              <p className="text-gray-400 mb-8">Settings coming soon — feature planned for the next system upgrade.</p>
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg font-bold transition-all"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Globe, ArrowRight, Shield, Radar, Skull } from 'lucide-react';

const threatData = [
  { name: '00:00', value: 12 },
  { name: '04:00', value: 8 },
  { name: '08:00', value: 15 },
  { name: '12:00', value: 42 },
  { name: '16:00', value: 30 },
  { name: '20:00', value: 25 },
  { name: '23:59', value: 18 },
];

const categoryData = [
  { name: 'Phishing', value: 400, color: '#3B82F6' },
  { name: 'Malware', value: 300, color: '#8B5CF6' },
  { name: 'DDoS', value: 200, color: '#EF4444' },
  { name: 'SQLi', value: 278, color: '#10B981' },
];

function DashboardOverview({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { 
    finalRiskScore, 
    riskLevel, 
    threatFeed, 
    policyScore, 
    permissionScore, 
    threatLevel,
    attacksDetected,
    leaksPrevented,
    activeSignals
  } = useAppStore();
  const [pulseValue, setPulseValue] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPulseValue(Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase">System <span className="text-cyber-cyan italic">Overview</span></h2>
          <p className="text-gray-400 text-sm font-mono uppercase tracking-widest mt-1">REAL-TIME MONITORING OF ACTIVE PRIVACY SIGNALS.</p>
        </div>
        <div className="flex gap-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn(
              "glass-card px-6 py-3 transition-all duration-500 flex items-center gap-4",
              getRiskStyles(finalRiskScore)
            )}
          >
            <div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Environmental Risk</div>
              <div className={cn(
                "text-2xl font-mono font-black italic transition-colors duration-500",
                getRiskColor(finalRiskScore),
                finalRiskScore >= 90 && "animate-pulse"
              )}>
                <AnimatedCounter value={finalRiskScore} suffix="%" /> {riskLevel}
              </div>
            </div>
            <div className={cn(
              "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500",
              finalRiskScore >= 70 ? "border-cyber-red shadow-[0_0_15px_rgba(255,59,59,0.3)]" : 
              finalRiskScore >= 30 ? "border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]" : 
              "border-cyber-cyan/30 shadow-[0_0_15px_rgba(0,245,255,0.1)]"
            )}>
               <ShieldAlert className={cn("w-6 h-6", finalRiskScore >= 70 ? "text-cyber-red animate-pulse" : "text-cyber-cyan")} />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Attacks (Global)" 
          value={attacksDetected.toLocaleString()} 
          score={finalRiskScore}
          trend={attacksDetected > 1000 ? "HIGH_INTENSITY" : "MONITORING"} 
          onClick={() => setActiveTab('threats')}
          source="Threat Feed"
          tooltip="Aggregated threat intelligence based on historical attack patterns"
        />
        <StatsCard 
          label="Total Leaks Prevented" 
          value={leaksPrevented.toLocaleString()} 
          score={0}
          isIntegrity={true}
          trend="SECURE_SHIELD" 
          onClick={() => setActiveTab('simulator')}
          source="Risk Engine"
          tooltip="Historical count of data exfiltration attempts blocked by neural firewall"
        />
        <StatsCard 
          label="Live Signals (Real-time)" 
          value={activeSignals.toString()} 
          score={finalRiskScore > 70 ? 80 : 20}
          trend="SYSTEM_PULSE" 
          onClick={() => setActiveTab('monitor')}
          source="Performance API"
          tooltip="Real-time signals from current system session"
        />
        <StatsCard 
          label="Neural Pulse" 
          value="99.9%" 
          score={0}
          trend="STABLE" 
          onClick={() => setActiveTab('monitor')}
          source="System"
        />
      </div>

      <div className="text-center pb-4">
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em] font-mono">
          Powered by live backend telemetry + AI-driven risk modeling
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 glass-card p-6 h-[450px]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-cyber-cyan mb-1">Threat Activity Telemetry</h3>
              <p className="text-[10px] text-gray-500 font-mono">NEURAL NETWORK VECTOR ANALYSIS</p>
            </div>
            <div className="flex gap-2">
               <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
               <span className="text-[8px] font-black text-cyber-cyan uppercase tracking-widest">Live</span>
            </div>
          </div>
          <div className="h-full pb-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0F19', border: '1px solid #ffffff10', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                  itemStyle={{ color: '#00F5FF' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00F5FF" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            onClick={() => setActiveTab('threats')}
            className="group cursor-pointer glass-card flex-1 p-8 border-cyber-cyan/20 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden bg-gradient-to-br from-cyber-cyan/5 to-transparent shadow-[0_0_50px_rgba(0,245,255,0.05)]"
          >
            <div className="absolute inset-0 bg-cyber-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Radar className="w-16 h-16 text-cyber-cyan animate-spin-slow relative z-10" />
            <div className="relative z-10">
              <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Live Threat Map</h3>
              <p className="text-xs text-gray-500 mt-2 font-mono">View global attack vectors in real-time</p>
            </div>
            <div className="flex items-center gap-2 text-cyber-cyan text-[10px] font-black uppercase tracking-widest pt-4 relative z-10">
              Launch Intelligence Console <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </motion.div>

          <div className="glass-card p-6 border-white/5 bg-white/[0.01]">
            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6">Distribution</h3>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                      <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={8}
                          dataKey="value"
                      >
                          {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                      </Pie>
                      <Tooltip />
                  </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold uppercase tracking-widest text-xs text-gray-400">Live Threat Feed</h3>
            <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
                <span className="text-[8px] font-bold text-cyber-red uppercase">Live</span>
            </span>
          </div>
          <div className="space-y-4">
            {threatFeed?.length > 0 ? (
              threatFeed.slice(0, 4).map((threat, i) => (
                <motion.div 
                  key={threat.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 group hover:bg-white/10 transition-all cursor-crosshair"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      threat?.severity === 'high' ? 'bg-cyber-red shadow-[0_0_8px_#FF3B3B] animate-pulse' :
                      threat?.severity === 'medium' ? 'bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]' : 
                      'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]'
                    )} />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium group-hover:text-cyber-cyan transition-colors">{(threat?.type || 'UNKNOWN').toUpperCase()}: Detected from {threat?.location || 'Unknown'}</span>
                      <span className="text-[8px] text-gray-500 font-mono italic uppercase">Node: {threat?.source || '---'} {"->"} {threat?.target || '---'}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">{threat?.timestamp ? new Date(threat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</span>
                </motion.div>
              ))
            ) : (
              <div className="p-12 text-center opacity-30 italic text-xs">Awaiting live threat feed...</div>
            )}
          </div>
        </div>
        
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 flex flex-col justify-center items-center text-center space-y-4 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-cyber-violet/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <ShieldAlert className="w-12 h-12 text-cyber-violet animate-pulse relative z-10" />
          <h3 className="text-xl font-bold relative z-10">Privacy Scan Required</h3>
          <p className="text-sm text-gray-400 max-w-xs relative z-10">It has been 24 hours since your last comprehensive system privacy audit.</p>
          <button 
            onClick={() => setActiveTab('policy')}
            className="px-8 py-3 bg-cyber-violet text-white font-bold rounded-lg hover:shadow-[0_0_30px_rgba(123,97,255,0.4)] transition-all relative z-10"
          >
            Run Scan Now
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function StatsCard({ label, value, trend, score, isIntegrity, onClick, source, tooltip }: any) {
  // If integrity, high score is good (green), low score is bad (red)
  // If risk, high score is bad (red), low score is good (green)
  const effectiveScore = isIntegrity ? 100 - score : score;
  
  return (
    <motion.button
      whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.08)' }}
      onClick={onClick}
      title={tooltip}
      className={cn(
        "glass-card p-6 text-left group transition-all cursor-pointer relative overflow-hidden",
        score > 0 ? getRiskStyles(effectiveScore) : "border-white/5"
      )}
    >
      <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-20 transition-opacity">
        {label.includes('Policy') ? <Shield className="w-12 h-12" /> : <Radar className="w-12 h-12" />}
      </div>
      <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2">{label}</div>
      <div className={cn(
        "text-4xl font-mono font-black mb-2 italic tracking-tighter transition-colors duration-500",
        score > 0 ? getRiskColor(effectiveScore) : "text-white/20"
      )}>{value}</div>
      <div className="flex justify-between items-center mt-4">
        <div className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">{trend}</div>
        <span className="text-[8px] font-black text-gray-600 uppercase italic tracking-widest">{source}</span>
      </div>
    </motion.button>
  );
}
