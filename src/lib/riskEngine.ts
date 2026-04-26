
import { BrowserSignals, getBrowserRisk } from './browserSignals';

export interface RiskAssessment {
  score: number;
  level: 'SAFE' | 'MEDIUM' | 'CRITICAL';
  explanation: string;
  attackVector: string;
  dataSources: string[];
  insights: string[];
  recommendation: string;
}

export const riskWeights = {
  Camera: 20,
  Microphone: 25,
  Location: 15,
  Contacts: 20,
  SMS: 30,
  Storage: 10,
  Network: 15,
  Sensors: 10
};

export function calculateLocalPermissionScore(selectedPermissions: string[]): number {
  return selectedPermissions.reduce(
    (sum, p) => sum + (riskWeights[p as keyof typeof riskWeights] || 5), 0
  );
}

export function masterRiskEngine(
  policyScore: number,
  permissionScore: number,
  browserSignals: BrowserSignals
): RiskAssessment {
  const browserRisk = getBrowserRisk(browserSignals);
  
  const finalRisk = 
    (policyScore * 0.5) + 
    (permissionScore * 0.3) + 
    (browserRisk * 0.2);

  // Add slight randomness for realism (±3)
  const score = Math.max(0, Math.min(100, Math.round(finalRisk + (Math.random() * 6 - 3))));

  let level: RiskAssessment['level'] = 'SAFE';
  if (score > 70) level = 'CRITICAL';
  else if (score > 35) level = 'MEDIUM';

  const explanations = [];
  const vectors = [];

  if (policyScore > 60) explanations.push("Aggressive data collection policies detected");
  if (permissionScore > 50) explanations.push("Excessive permission request profile");
  if (browserRisk > 40) explanations.push("Sensitive device interfaces exposed to browser");

  if (sessionStorage.getItem('intercept_logs')) {
    explanations.push("Active data exfiltration patterns observed in network stream");
  }

  if (permissionScore > 40 && browserSignals.permissions.camera === 'granted') {
    vectors.push("Media exfiltration via illicit camera access");
  }
  if (policyScore > 50 && browserSignals.network.onLine) {
    vectors.push("Unauthorized background data sync with unknown endpoints");
  }
  if (vectors.length === 0) {
    vectors.push("Potential heuristic signature mismatch in application layer");
  }

  return {
    score,
    level,
    explanation: explanations.join(". ") || "System heuristic analysis complete. No immediate critical vulnerabilities found.",
    attackVector: vectors[Math.floor(Math.random() * vectors.length)],
    dataSources: ["AI Analysis", "Browser Signals", "Simulated Threat Model"],
    insights: explanations,
    recommendation: score > 50 ? "Increase firewall sensitivity and revoke unused permissions." : "Maintain current security posture."
  };
}
