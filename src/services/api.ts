import axios from 'axios';

const BASE_URL = 'https://permisense-backend-juwr.onrender.com';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface PolicyAnalysisResponse {
  riskScore: number;
  riskLevel: string;
  confidence: number;
  explanation: string;
  summary: string;
  recommendation: string;
  highlightedRisks: string[];
  categories: {
    sharing?: string;
    retention?: string;
    sensitiveUsage?: string;
    [key: string]: string | undefined;
  };
}

export interface PermissionAnalysisResponse {
  riskScore: number;
  explanation: string;
  confidence: number;
  insights: string[];
}

export interface AttackSimulationResponse {
  status?: string;
  riskScore: number;
  riskLevel: string;
  confidence: number;
  explanation: string;
  recommendation: string;
  insights: string[];
}

export interface Log {
  id: string;
  timestamp: string;
  event: string;
  status: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';
  details: string;
}

export interface RiskAnalysisResponse {
  score: number;
  level: 'SAFE' | 'MEDIUM' | 'HIGH';
  status: string;
}

export interface ThreatEvent {
  id: string;
  source: string;
  target: string;
  type: 'attack' | 'monitor' | 'suspicious';
  location: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}

export interface MonitorResponse {
  alerts: Log[];
  score_delta: number;
}

export const policyService = {
  analyzeText: (text: string) => 
    api.post<PolicyAnalysisResponse>('/api/analyze-policy', { policy_text: text }),
  
  analyzeFile: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<PolicyAnalysisResponse>('/api/analyze-policy', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  
  analyzeUrl: (url: string) => 
    api.post<PolicyAnalysisResponse>('/api/analyze-policy', { url }),
};

export const permissionService = {
  analyze: (appName: string, permissions: string[]) => 
    api.post<PermissionAnalysisResponse>('/api/analyze-permissions', { appName, permissions }),
};

export const simulationService = {
  initializeAttack: (policyScore: number, permissionScore: number) => 
    api.post<AttackSimulationResponse>('/api/simulate-attack', { policyScore, permissionScore }),
};

export const riskService = {
  calculateRisk: (signals: any) => 
    api.post<RiskAnalysisResponse>('/api/calculate-risk', { signals }),
};

export const threatService = {
  getFeed: () => api.get<ThreatEvent[]>('/api/threat-feed'),
};

export const monitorService = {
  monitorBehavior: (signals: any) => 
    api.post<MonitorResponse>('/api/monitor-behavior', { signals }),
  
  getLogs: () => api.get<Log[]>('/api/logs'),
  
  getHealth: () => api.get('/api/health'),
};
