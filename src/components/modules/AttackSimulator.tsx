import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Loader2, Terminal as TerminalIcon, AlertTriangle, ShieldCheck, Activity, Globe, Database, ShieldAlert } from 'lucide-react';
import { simulationService, AttackSimulationResponse } from '../../services/api';
import { useAppStore } from '../../store/useAppStore';
import { cn, getRiskLevel } from '../../lib/utils';
import { toast } from 'sonner';
import { getBrowserSignals } from '../../lib/browserSignals';
import { masterRiskEngine } from '../../lib/riskEngine';

function TypewriterMessage({ message }: { message: string }) {
  const [text, setText] = React.useState('');
  
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(message.slice(0, i));
      i++;
      if (i > message.length) clearInterval(interval);
    }, 20); // Faster typewriter
    return () => clearInterval(interval);
  }, [message]);

  return <span>{text}</span>;
}

export function AttackSimulator() {
  const [result, setResult] = React.useState<any | null>(null);
  const { 
    simLogs, 
    addSimLog, 
    clearSimLogs, 
    policyScore, 
    permissionScore, 
    setThreatLevel, 
    systemReady, 
    initStatus,
    setFinalRiskScore,
    setRiskLevel
  } = useAppStore();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [loading, setLoading] = React.useState(false);

  const simulateDynamicLogs = async (pScore: number, permScore: number) => {
    const steps = [
      { message: "Initializing adversarial engine...", type: "INFO" },
      { message: `Scanning system surface (Policy Complexity: ${pScore}%)`, type: "INFO" },
    ];

    if (pScore > 50) {
      steps.push({ message: "Identifying policy weak points...", type: "WARNING" });
      steps.push({ message: "Policy vulnerability: Insufficient Data Anonymization detected", type: "CRITICAL" });
    }

    steps.push({ message: `Audit permissions vector (Request Count: ${permScore}%)`, type: "INFO" });
    
    if (permScore > 50) {
      steps.push({ message: "Permissions escalation path identified...", type: "WARNING" });
      steps.push({ message: "Exploiting high-privilege sensor access...", type: "CRITICAL" });
    } else {
      steps.push({ message: "Strict permission boundaries detected. Attempting heuristic bypass...", type: "INFO" });
    }

    steps.push({ message: "Probing real browser signal leaks...", type: "INFO" });
    steps.push({ message: "Neural payload deployed", type: "INFO" });

    for (const step of steps) {
      addSimLog({
        timestamp: new Date().toLocaleTimeString(),
        message: step.message,
        type: step.type,
      });
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  };

  const handleAttack = async () => {
    if (!systemReady) {
      return toast.error('Neural Kernel Initialization in progress...', {
        description: `Current status: ${initStatus}`
      });
    }

    if (policyScore === 0 && permissionScore === 0) {
      return toast.error('Run Policy and Permission analysis first to build threat model');
    }

    setLoading(true);
    setResult(null);
    clearSimLogs();
    
    const toastId = toast.loading('Initializing threat model...');
    
    try {
      await simulateDynamicLogs(policyScore, permissionScore);
      
      const res = await simulationService.initializeAttack(policyScore, permissionScore);
      const backendData = res?.data;
      
      const signals = await getBrowserSignals();
      const hybridResult = masterRiskEngine(policyScore, permissionScore, signals);

      const liveThreatCount = Math.min((useAppStore.getState().threatFeed?.length || 0), 20);
      
      // Task 1: Adaptive Risk Model
      const calculatedRisk = (policyScore * 0.4) + (permissionScore * 0.4) + (liveThreatCount * 2);
      const finalRisk = Math.max(0, Math.min(100, Math.floor(calculatedRisk)));
      
      // Merge results
      const finalResult = {
        ...hybridResult,
        score: finalRisk,
        explanation: backendData?.explanation || hybridResult.explanation,
        recommendation: backendData?.recommendation || hybridResult.recommendation,
        level: getRiskLevel(finalRisk),
        insights: backendData?.insights || hybridResult.insights,
        confidence: backendData?.confidence || 0.85
      };
      
      setResult(finalResult);
      setThreatLevel(finalResult.score);
      setFinalRiskScore(finalResult.score);
      setRiskLevel(finalResult.level as any);
      
      toast.success('Attack simulation completed', { id: toastId });
    } catch (err: any) {
      console.error("ATTACK API ERROR:", err);
      toast.error('Simulation engine error', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [simLogs]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold">Attack Simulator</h2>
          <p className="text-gray-400">Heuristic penetration testing to identify data vulnerabilities.</p>
        </div>
        
        <button
          onClick={handleAttack}
          disabled={loading || !systemReady || (policyScore === 0 && permissionScore === 0)}
          className={cn(
            "px-8 py-3 font-bold rounded-lg flex items-center gap-3 transition-all active:scale-95 whitespace-nowrap",
            !systemReady || (policyScore === 0 && permissionScore === 0)
              ? "bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed"
              : "bg-cyber-red text-white hover:shadow-[0_0_30px_rgba(255,59,59,0.4)] disabled:opacity-50"
          )}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              SIMULATING...
            </>
          ) : !systemReady ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              BOOTING...
            </>
          ) : (policyScore === 0 && permissionScore === 0) ? (
            <>
              <ShieldAlert className="w-5 h-5 text-gray-500" />
              AWAITING SCAN
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              INITIALIZE ATTACK
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        {/* Terminal Section */}
        <div className="lg:col-span-2 glass-card bg-black/60 border-cyber-cyan/10 flex flex-col overflow-hidden h-[500px]">
          <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-cyber-red" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="text-[10px] font-mono text-gray-500 uppercase">SIMULATOR_CORE_V2.0 — PORT_{Math.floor(Math.random() * 9000 + 1000)}</div>
          </div>
          
          <div ref={scrollRef} className="flex-1 p-6 font-mono text-xs space-y-2 overflow-y-auto terminal-scroll">
            {simLogs.length === 0 && !loading && (
              <div className="text-gray-600 flex items-center gap-2">
                <TerminalIcon className="w-3 h-3" />
                Awaiting sequence initiation...
              </div>
            )}
            
            {simLogs.map((log, i) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={i}
                className={cn(
                  "flex gap-4 leading-relaxed",
                  log.type === 'CRITICAL' ? 'text-cyber-red font-bold animate-pulse' :
                  log.type === 'WARNING' ? 'text-yellow-400' : 'text-cyber-cyan'
                )}
              >
                <span className="text-gray-600 flex-shrink-0">[{log.timestamp}]</span>
                <span className="text-gray-500 flex-shrink-0">&gt;</span>
                <TypewriterMessage message={log.message} />
              </motion.div>
            ))}
            
            {loading && (
               <div className="flex gap-4 leading-relaxed text-cyber-cyan animate-pulse">
                  <span className="text-gray-600">[{new Date().toLocaleTimeString()}]</span>
                  <span className="text-gray-500">&gt;</span>
                  <span>Executing kernel protocols...</span>
                  <span className="w-2 h-4 bg-cyber-cyan animate-blink-fast" />
               </div>
            )}

            {result && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 border border-cyber-red/30 bg-cyber-red/10 text-cyber-red rounded font-bold uppercase tracking-widest text-[10px] text-center shadow-[0_0_15px_rgba(255,59,59,0.1)] flex items-center justify-center gap-4"
              >
                <div className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
                EXPLOIT COMPLETE — SYSTEM COMPROMISED
                <div className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Result Card */}
        <AnimatePresence>
          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-8 border-cyber-red/20 h-fit overflow-y-auto terminal-scroll max-h-[500px]"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-cyber-red/10 border-2 border-cyber-red flex flex-col items-center justify-center shadow-[0_0_20px_#FF3B3B]">
                  <span className="text-2xl font-mono font-bold text-cyber-red">{result?.score}%</span>
                  <span className="text-[6px] font-black uppercase text-cyber-red/60 -mt-1">Risk</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tighter text-cyber-red">
                    {result?.level} THREAT LEVEL
                  </h3>
                  <p className="text-[8px] font-mono text-gray-500 uppercase tracking-widest mt-1">Adaptive Risk Score (based on system posture)</p>
                  <div className="flex gap-2 justify-center mt-2">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">Confidence: {Math.round((result?.confidence || 0) * 100)}%</span>
                    {result?.dataSources?.map((s: string) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">{s}</span>
                    ))}
                  </div>
                </div>
                
                <div className="w-full space-y-4">
                  <div>
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left mb-2">Technical Insights</h4>
                    <div className="space-y-1">
                      {result?.insights?.map((insight: string, idx: number) => (
                        <div key={idx} className="flex gap-2 text-[10px] text-gray-400 font-mono">
                          <span className="text-cyber-red">&gt;</span>
                          <span>{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left mb-2">Exfiltration Vector</h4>
                    <div className="p-3 bg-cyber-red/5 border border-cyber-red/30 rounded-lg text-cyber-red text-xs font-mono font-bold">
                       {result.attackVector}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left mb-2">Technical Summary</h4>
                    <div className="p-4 bg-white/5 rounded-lg border border-white/5 text-gray-300 text-xs italic font-medium leading-relaxed text-left">
                      "{result?.explanation}"
                    </div>
                  </div>
                </div>

                <div className="w-full pt-6 border-t border-white/5">
                  <div className="p-3 bg-cyber-violet/5 rounded border border-cyber-violet/20 text-left">
                    <h5 className="text-[8px] font-bold text-cyber-violet uppercase mb-1">Defense Protocol</h5>
                    <p className="text-[10px] text-gray-400 leading-tight">{result?.recommendation}</p>
                  </div>
                </div>

                <button className="w-full py-2 mt-4 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold uppercase tracking-widest transition-all">
                  EXPORT PAYLOAD DATA
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
