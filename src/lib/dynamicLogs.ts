
import { BrowserSignals } from './browserSignals';

export interface LogEntry {
  id: string;
  timestamp: string;
  event: string;
  status: 'SAFE' | 'WARNING' | 'CRITICAL';
  details: string;
}

const EVENT_TEMPLATES = [
  { event: 'Inbound Scanning', baseDetails: 'Network probe detected from external node ', status: 'WARNING' },
  { event: 'Encryption Handshake', baseDetails: 'TLS 1.3 tunnel established with secure peer ', status: 'SAFE' },
  { event: 'Heuristic Match', baseDetails: 'Application signature matches known tracker pattern in ', status: 'WARNING' },
  { event: 'Kernel Sentinel', baseDetails: 'Integrity check complete. Module verified: ', status: 'SAFE' },
  { event: 'Permission Access', baseDetails: 'Application requested interface access: ', status: 'WARNING' },
  { event: 'Data Compression', baseDetails: 'Reducing payload size for efficient exfiltration prevention in ', status: 'SAFE' },
  { event: 'Firewall Block', baseDetails: 'Unauthorized packet rejected from ', status: 'CRITICAL' },
];

export function generateDynamicLog(signals: BrowserSignals): LogEntry {
  const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
  const randomIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
  const resources = ['CAMERA_BUFFER', 'GEO_LOCATION_PULSE', 'SQL_INJECT_VECTOR', 'ROOT_ACCESS_DAEMON'];
  
  let details = template.baseDetails;
  if (template.event === 'Inbound Scanning') details += randomIP;
  if (template.event === 'Heuristic Match') details += resources[Math.floor(Math.random() * resources.length)];
  if (template.event === 'Permission Access') details += Object.keys(signals.permissions)[Math.floor(Math.random() * 4)].toUpperCase();
  if (template.event === 'Kernel Sentinel') details += `V${Math.floor(Math.random() * 9)}.${Math.floor(Math.random() * 99)}`;
  if (template.event === 'Firewall Block') details += `${randomIP} [PORT ${Math.floor(Math.random() * 9000) + 1000}]`;

  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toLocaleTimeString(),
    event: template.event,
    status: template.status as any,
    details: details
  };
}

export function getBrowserLogs(signals: BrowserSignals): LogEntry[] {
  const browserLogs: LogEntry[] = [];
  
  if (signals.network.effectiveType) {
    browserLogs.push({
      id: 'net-1',
      timestamp: new Date().toLocaleTimeString(),
      event: 'Network Topology',
      status: 'SAFE',
      details: `Active connection established via ${signals.network.effectiveType.toUpperCase()} network`
    });
  }

  Object.entries(signals.permissions).forEach(([name, state]) => {
    if (state === 'granted') {
      browserLogs.push({
        id: `perm-${name}`,
        timestamp: new Date().toLocaleTimeString(),
        event: 'System Surface Exposed',
        status: 'WARNING',
        details: `Active sensor permission granted for ${name.toUpperCase()}`
      });
    }
  });

  return browserLogs;
}
