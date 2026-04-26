import { create } from 'zustand';
import { Log, ThreatEvent } from '../services/api';

interface AppState {
  isSecureSystemEntered: boolean;
  enterSecureSystem: () => void;
  leaveSecureSystem: () => void;
  
  // Dashboard state
  isSidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Simulation logs
  simLogs: { timestamp: string; message: string; type: string }[];
  addSimLog: (log: { timestamp: string; message: string; type: string }) => void;
  clearSimLogs: () => void;
  
  // System Health
  threatLevel: number;
  setThreatLevel: (level: number) => void;

  policyScore: number;
  setPolicyScore: (score: number) => void;

  permissionScore: number;
  setPermissionScore: (score: number) => void;

  // Real-time states
  finalRiskScore: number;
  setFinalRiskScore: (score: number) => void;
  
  riskLevel: 'SAFE' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  setRiskLevel: (level: 'SAFE' | 'MEDIUM' | 'HIGH' | 'CRITICAL') => void;
  
  monitorLogs: Log[];
  setMonitorLogs: (logs: Log[]) => void;
  addMonitorLog: (log: Log) => void;
  
  threatFeed: ThreatEvent[];
  setThreatFeed: (feed: ThreatEvent[]) => void;

  simulationResult: any | null;
  setSimulationResult: (result: any | null) => void;

  // Real Dashboard Counters
  attacksDetected: number;
  setAttacksDetected: (n: number | ((prev: number) => number)) => void;
  leaksPrevented: number;
  setLeaksPrevented: (n: number | ((prev: number) => number)) => void;
  activeSignals: number;
  setActiveSignals: (n: number) => void;

  // System Initialization
  systemReady: boolean;
  setSystemReady: (ready: boolean) => void;
  
  initStatus: string;
  setInitStatus: (status: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isSecureSystemEntered: false,
  enterSecureSystem: () => set({ isSecureSystemEntered: true }),
  leaveSecureSystem: () => set({ isSecureSystemEntered: false }),
  
  isSidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
  
  activeTab: 'dashboard',
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  simLogs: [],
  addSimLog: (log) => set((state) => ({ simLogs: [...state.simLogs, log] })),
  clearSimLogs: () => set({ simLogs: [] }),
  
  threatLevel: 12,
  setThreatLevel: (level) => set({ threatLevel: level }),

  policyScore: 0,
  setPolicyScore: (score) => set({ policyScore: score }),

  permissionScore: 0,
  setPermissionScore: (score) => set({ permissionScore: score }),

  finalRiskScore: 12,
  setFinalRiskScore: (score) => set({ finalRiskScore: score }),
  
  riskLevel: 'SAFE',
  setRiskLevel: (level) => set({ riskLevel: level }),
  
  monitorLogs: [],
  setMonitorLogs: (logs) => set({ monitorLogs: logs }),
  addMonitorLog: (log) => set((state) => ({ 
    monitorLogs: [log, ...state.monitorLogs].slice(0, 15) 
  })),
  
  threatFeed: [],
  setThreatFeed: (feed) => set({ threatFeed: feed }),

  simulationResult: null,
  setSimulationResult: (result) => set({ simulationResult: result }),
  
  attacksDetected: 1240,
  setAttacksDetected: (n) => set((state: any) => ({ attacksDetected: typeof n === 'function' ? n(state.attacksDetected) : n })),
  leaksPrevented: 8430,
  setLeaksPrevented: (n) => set((state: any) => ({ leaksPrevented: typeof n === 'function' ? n(state.leaksPrevented) : n })),
  activeSignals: 156,
  setActiveSignals: (n) => set({ activeSignals: n }),
  
  systemReady: false,
  setSystemReady: (ready) => set({ systemReady: ready }),
  
  initStatus: 'OFFLINE',
  setInitStatus: (status) => set({ initStatus: status }),
}));
