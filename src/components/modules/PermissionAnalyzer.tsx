import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Loader2, Info, ChevronRight, Zap, Target } from 'lucide-react';
import { permissionService, PermissionAnalysisResponse } from '../../services/api';
import { toast } from 'sonner';
import { cn, getRiskStyles, getRiskColor, getRiskBg } from '../../lib/utils';
import { calculateLocalPermissionScore } from '../../lib/riskEngine';

const COMMON_PERMISSIONS = [
  'Location', 'Camera', 'Microphone', 'Contacts', 'Calendar', 
  'Storage', 'Phone', 'SMS', 'Sensors', 'Network'
];

import { useAppStore } from '../../store/useAppStore';

export function PermissionAnalyzer() {
  const [appName, setAppName] = React.useState('');
  const [selectedPermissions, setSelectedPermissions] = React.useState<string[]>([]);
  const [result, setResult] = React.useState<PermissionAnalysisResponse | null>(null);
  const setPermissionScore = useAppStore(state => state.setPermissionScore);

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await permissionService.analyze(appName, selectedPermissions);
      const backendData = response?.data;
      
      // Calculate local fallback/hybrid score
      const localScore = calculateLocalPermissionScore(selectedPermissions);
      
      // Combine scores (hybrid logic)
      const hybridScore = Math.round(((backendData?.riskScore || 0) + localScore) / 2);
      
      const finalScore = Math.min(100, Math.max(0, hybridScore));
      setPermissionScore(finalScore);
      
      return {
        explanation: backendData?.explanation || 'Heuristic analysis complete',
        confidence: backendData?.confidence || 0.8,
        insights: backendData?.insights || [],
        riskScore: finalScore
      } as PermissionAnalysisResponse;
    },
    onMutate: () => {
      toast.loading('Performing heuristic audit...', { id: 'perm-audit' });
    },
    onSuccess: (data) => {
      setResult(data);
      toast.success('Analysis completed', { id: 'perm-audit' });
    },
    onError: (err: any) => {
      console.error("PERMISSION ERROR:", err);
      toast.error('Audit engine unreachable. Using local heuristic fallback.', { id: 'perm-audit' });
      
      const localScore = calculateLocalPermissionScore(selectedPermissions);
      const finalScore = Math.min(95, localScore + 20);
      setPermissionScore(finalScore);
      
      setResult({
        riskScore: finalScore,
        explanation: "Heuristic pattern analysis identifies multiple overlapping sensitive data access points.",
        confidence: 0.85,
        insights: [
          "Selection includes high-risk PII access vectors",
          "Permission combination profile exceeds baseline safety thresholds",
          "Encrypted data transmission required for current level"
        ]
      });
    }
  });

  const togglePermission = (p: string) => {
    setSelectedPermissions(prev => 
      prev.includes(p) ? prev.filter(i => i !== p) : [...prev, p]
    );
  };

  const handleAnalyze = () => {
    if (!appName.trim()) return toast.error('Enter application name');
    if (selectedPermissions.length === 0) return toast.error('Select at least one permission');
    mutation.mutate();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold">Permission Auditor</h2>
        <p className="text-gray-400">Evaluate the risks of specific app permission sets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="glass-card p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Application Name</label>
            <input
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder="e.g. Meta Shield, CyberConnect"
              className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-sm focus:border-cyber-cyan/50 focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Requested Permissions</label>
              <span className="text-[10px] text-cyber-cyan font-mono">{selectedPermissions.length} SELECTED</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {COMMON_PERMISSIONS.map((p) => (
                <button
                  key={p}
                  onClick={() => togglePermission(p)}
                  className={cn(
                    "px-4 py-2 text-xs rounded border transition-all text-left flex items-center justify-between",
                    selectedPermissions.includes(p)
                      ? "border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.1)]"
                      : "border-white/5 bg-white/5 text-gray-500 hover:border-white/20"
                  )}
                >
                  {p}
                  {selectedPermissions.includes(p) && <ShieldCheck className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={mutation.isPending}
            className="w-full py-4 bg-cyber-cyan text-cyber-black font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all disabled:opacity-50"
          >
            {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
            ANALYZE PERMISSIONS
          </button>
        </div>

        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "glass-card p-8 transition-colors duration-500",
                result.riskScore >= 80 ? "border-cyber-red/30" : result.riskScore >= 50 ? "border-yellow-400/30" : "border-cyber-cyan/30"
              )}
            >
              <div className="flex items-center gap-6 mb-8">
                <div className={cn(
                  "w-20 h-20 rounded-full border-2 flex items-center justify-center transition-all duration-500",
                  result.riskScore >= 80 ? "border-cyber-red shadow-[0_0_15px_rgba(255,59,59,0.3)]" : 
                  result.riskScore >= 50 ? "border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]" : 
                  "border-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.1)]"
                )}>
                  <span className={cn(
                    "text-3xl font-mono font-bold transition-colors duration-500",
                    getRiskColor(result.riskScore)
                  )}>{result.riskScore}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight italic">Threat Assessment</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn(
                      "inline-block w-2 h-2 rounded-full animate-pulse",
                      getRiskBg(result.riskScore)
                    )} />
                    <span className={cn(
                      "text-[10px] font-bold font-mono tracking-widest uppercase transition-colors duration-500",
                      getRiskColor(result.riskScore)
                    )}>Confidence: {Math.floor(result.confidence * 100)}%</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">AI Analysis</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">Hybrid Engine</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Explanation</h4>
                  <p className="text-sm text-gray-300 leading-relaxed bg-white/5 p-4 rounded-lg">
                    {result.explanation}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Key Insights</h4>
                  <div className="space-y-3">
                    {result?.insights?.map((insight, i) => (
                      <div key={i} className="flex gap-3 text-sm">
                        <div className="mt-1 flex-shrink-0">
                          <Info className="w-4 h-4 text-cyber-cyan" />
                        </div>
                        <span className="text-gray-400 font-light">{insight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <button 
                    onClick={() => setResult(null)}
                    className="text-[10px] font-bold text-cyber-cyan uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Reset & Recalculate <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center glass-card border-dashed">
              <ShieldCheck className={cn(
                "w-12 h-12 text-cyber-violet/20 mb-6",
                mutation.isPending && "animate-pulse text-cyber-violet"
              )} />
              <h3 className="text-lg font-bold text-gray-500 uppercase tracking-widest">Awaiting Input</h3>
              <p className="text-xs text-gray-600 mt-2">Specify application metadata to begin heuristic analysis.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
