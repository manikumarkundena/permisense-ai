import { useEffect, useCallback, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { monitorService, riskService, threatService, policyService, permissionService } from '../services/api';
import { toast } from 'sonner';

export function useRealtimeMonitor() {
  const { 
    setFinalRiskScore, 
    setRiskLevel, 
    addMonitorLog, 
    setThreatFeed,
    systemReady,
    setSystemReady,
    setInitStatus,
    setPolicyScore,
    setPermissionScore,
    setAttacksDetected,
    setLeaksPrevented,
    setActiveSignals,
    permissionScore,
    policyScore
  } = useAppStore();

  const isBootstrapping = useRef(false);

  const collectBrowserSignals = useCallback(() => {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    return {
      online: navigator.onLine,
      effectiveType: connection?.effectiveType || '4g',
      memory: (navigator as any).deviceMemory || 8,
      userAgent: navigator.userAgent,
      platform: (navigator as any).platform || 'unknown',
      language: navigator.language,
      timestamp: new Date().toISOString(),
      activity: [], // Required for monitor-behavior
      appId: 'permisense-web-client'
    };
  }, []);

  const bootstrapSystem = useCallback(async () => {
    if (systemReady || isBootstrapping.current) return;
    
    isBootstrapping.current = true;
    try {
      setInitStatus('PARSING PRIVACY POLICY...');
      const policyRes = await policyService.analyzeText("Standard data collection policy for real-time monitoring. We protect user privacy through neural encryption and endpoint isolation.");
      setPolicyScore(policyRes?.data?.riskScore || 0);
      
      await new Promise(r => setTimeout(r, 800));
      setInitStatus('ANALYZING BROWSER PERMISSIONS...');
      const permRes = await permissionService.analyze('System Guardian', ['camera', 'geolocation', 'microphone']);
      setPermissionScore(permRes?.data?.riskScore || 0);
      
      await new Promise(r => setTimeout(r, 800));
      setInitStatus('GENERATING NEURAL RISK MODEL...');
      const signals = collectBrowserSignals();
      
      const liveThreatRes = await threatService.getFeed();
      const liveSignalsCount = Array.isArray(liveThreatRes?.data) ? Math.min(liveThreatRes.data.length, 20) : 0;
      
      const calculatedRisk = ((policyRes?.data?.riskScore || 0) * 0.4) + ((permRes?.data?.riskScore || 0) * 0.4) + (liveSignalsCount * 2);
      const finalRisk = Math.max(0, Math.min(100, Math.floor(calculatedRisk)));
      
      setFinalRiskScore(finalRisk);
      if (finalRisk >= 70) setRiskLevel('HIGH');
      else if (finalRisk >= 30) setRiskLevel('MEDIUM');
      else setRiskLevel('SAFE');
      
      await new Promise(r => setTimeout(r, 800));
      setInitStatus('STARTING LIVE MONITORING...');
      setSystemReady(true);
      toast.success('System Intelligence Fully Operational');
    } catch (error) {
      console.error('System bootstrap failed:', error);
      setInitStatus('SYSTEM ERROR - RETRYING');
      isBootstrapping.current = false;
    }
  }, [systemReady, setInitStatus, setPolicyScore, setPermissionScore, collectBrowserSignals, setFinalRiskScore, setRiskLevel, setSystemReady]);

  const updateTelemetry = useCallback(async () => {
    if (!systemReady) return;
    const signals = collectBrowserSignals();

    // 1. Monitor Behavior
    try {
      const monitorRes = await monitorService.monitorBehavior(signals);
      if (monitorRes?.data?.alerts && Array.isArray(monitorRes.data.alerts)) {
        monitorRes.data.alerts.forEach(alert => {
          if (alert) addMonitorLog(alert);
          if (alert?.status === 'CRITICAL') {
            toast.error(`CRITICAL: ${alert.event}`, {
              description: alert.details,
              duration: 5000,
            });
          }
        });
      }
    } catch (e) {
      console.warn('Monitor Behavior API error:', e);
    }

    // 2. Threat Feed
    let liveSignals = 0;
    try {
      const threatRes = await threatService.getFeed();
      if (threatRes?.data && Array.isArray(threatRes.data)) {
        setThreatFeed(threatRes.data);
        
        // Task 2: Hybrid Model for Global vs Live
        liveSignals = Math.min(threatRes.data.length, 20);
        setActiveSignals(liveSignals);

        const BASELINE_ATTACKS = 50000;
        const growth = Date.now() / 10000000;
        const totalAttacks = Math.floor(BASELINE_ATTACKS + growth + liveSignals * 25);
        setAttacksDetected(totalAttacks);

        const leaksPrevented = Math.floor(totalAttacks * 0.06);
        setLeaksPrevented(leaksPrevented);
      }
    } catch (e) {
      console.warn('Threat Feed API error:', e);
    }

    // 3. Adaptive Risk Score
    const calculatedRisk = (policyScore * 0.4) + (permissionScore * 0.4) + (liveSignals * 2);
    const finalRisk = Math.max(0, Math.min(100, Math.floor(calculatedRisk)));
    
    // Check if we should use backend or frontend score
    // We prefer the adaptive model for consistency with user request
    setFinalRiskScore(finalRisk);
    
    // Risk level derived from lib/utils which I aligned to 30/70
    if (finalRisk >= 70) setRiskLevel('HIGH');
    else if (finalRisk >= 30) setRiskLevel('MEDIUM');
    else setRiskLevel('SAFE');
  }, [collectBrowserSignals, addMonitorLog, setThreatFeed, setFinalRiskScore, setRiskLevel, permissionScore, policyScore, setAttacksDetected, setLeaksPrevented, setActiveSignals]);

  useEffect(() => {
    if (!systemReady) {
      bootstrapSystem();
      return;
    }

    // Initial fetch
    updateTelemetry();

    // Set interval loop (3-5 seconds)
    const interval = setInterval(updateTelemetry, 5000);

    return () => clearInterval(interval);
  }, [updateTelemetry, systemReady, bootstrapSystem]);
}
