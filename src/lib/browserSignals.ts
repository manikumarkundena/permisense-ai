
export interface BrowserSignals {
  network: {
    effectiveType: string;
    onLine: boolean;
  };
  device: {
    userAgent: string;
    platform: string;
    memory?: number;
    hardwareConcurrency: number;
    language: string;
  };
  permissions: {
    camera: string;
    microphone: string;
    geolocation: string;
    notifications: string;
  };
}

export async function getBrowserSignals(): Promise<BrowserSignals> {
  const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
  
  const signals: BrowserSignals = {
    network: {
      effectiveType: connection?.effectiveType || 'unknown',
      onLine: navigator.onLine,
    },
    device: {
      userAgent: navigator.userAgent,
      platform: (navigator as any).platform || 'unknown',
      memory: (navigator as any).deviceMemory,
      hardwareConcurrency: navigator.hardwareConcurrency,
      language: navigator.language,
    },
    permissions: {
      camera: 'prompt',
      microphone: 'prompt',
      geolocation: 'prompt',
      notifications: 'prompt',
    },
  };

  // Check permissions where supported
  try {
    const permNames: (keyof BrowserSignals['permissions'])[] = ['camera', 'microphone', 'geolocation', 'notifications'];
    
    const results = await Promise.all(
      permNames.map(name => 
        navigator.permissions.query({ name: name as any })
          .then(res => res.state)
          .catch(() => 'prompt')
      )
    );

    permNames.forEach((name, i) => {
      signals.permissions[name] = results[i];
    });
  } catch (e) {
    console.warn("Permissions API not fully supported", e);
  }

  return signals;
}

export function getBrowserRisk(signals: BrowserSignals): number {
  let risk = 0;
  
  // High risk if permissions are already granted for sensitive things
  if (signals.permissions.camera === 'granted') risk += 30;
  if (signals.permissions.microphone === 'granted') risk += 30;
  if (signals.permissions.geolocation === 'granted') risk += 20;

  // Network risk
  if (signals.network.effectiveType === '2g' || signals.network.effectiveType === '3g') risk += 10;
  if (!signals.network.onLine) risk += 5;

  return Math.min(risk, 100);
}
