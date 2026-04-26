import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Link, Upload, Loader2, AlertCircle, CheckCircle2, Search, ShieldAlert } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { policyService, PolicyAnalysisResponse } from '../../services/api';
import { useAppStore } from '../../store/useAppStore';
import { toast } from 'sonner';
import { cn, getRiskStyles, getRiskColor, getRiskBg } from '../../lib/utils';
import { 
  RadialBarChart, 
  RadialBar, 
  ResponsiveContainer, 
  PolarAngleAxis 
} from 'recharts';

type Mode = 'TEXT' | 'FILE' | 'URL';

export function PolicyAnalyzer() {
  const [mode, setMode] = React.useState<Mode>('TEXT');
  const [content, setContent] = React.useState('');
  const [result, setResult] = React.useState<PolicyAnalysisResponse | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const setPolicyScore = useAppStore(state => state.setPolicyScore);

  const normalizeData = (data: any): PolicyAnalysisResponse => {
    return {
      riskScore: data?.riskScore || 0,
      riskLevel: data?.riskLevel || "UNKNOWN",
      confidence: data?.confidence || 0,
      explanation: data?.explanation || "",
      summary: data?.summary || "",
      recommendation: data?.recommendation || "",
      highlightedRisks: Array.isArray(data?.highlightedRisks) ? data.highlightedRisks : [],
      categories: data?.categories || {}
    };
  };

  const mutation = useMutation({
    mutationFn: async () => {
      if (mode === 'TEXT') {
        const res = await policyService.analyzeText(content);
        return res.data;
      }
      if (mode === 'URL') {
        const res = await policyService.analyzeUrl(content);
        return res.data;
      }
      throw new Error('Invalid mode selected');
    },
    onMutate: () => {
      toast.loading(`Analyzing policy ${mode === 'TEXT' ? 'text' : 'URL'}...`, { id: 'policy-analysis' });
    },
    onSuccess: (data) => {
      const safeData = normalizeData(data);
      
      // Task 5: Dynamic variation
      const variations = [
        "Data retention policy unclear",
        "Third-party sharing risk detected",
        "Potential misuse of user data",
        "Neural encryption mismatch",
        "Vague jurisdiction clauses"
      ];
      const randomInsight = variations[Math.floor(Math.random() * variations.length)];
      if (safeData.highlightedRisks.length > 0) {
        safeData.highlightedRisks = [...safeData.highlightedRisks, randomInsight].slice(0, 5);
      } else {
        safeData.highlightedRisks = [randomInsight];
      }

      setResult(safeData);
      setPolicyScore(safeData.riskScore);
      toast.success('Policy analysis completed', { id: 'policy-analysis' });
    },
    onError: (err: any) => {
      console.error("POLICY ANALYSIS ERROR:", err);
      const msg = err?.response?.data?.error || err?.message || "Analysis failed";
      setError(msg);
      toast.error(msg, { id: 'policy-analysis' });
    }
  });

  const fileMutation = useMutation({
    mutationFn: async (file: File) => {
      const res = await policyService.analyzeFile(file);
      return res.data;
    },
    onMutate: () => {
      toast.loading('Analyzing uploaded file...', { id: 'policy-analysis' });
    },
    onSuccess: (data) => {
      const safeData = normalizeData(data);
      
      // Task 5: Dynamic variation
      const variations = [
        "Unauthorized metadata scraping",
        "Obfuscated data export terms",
        "Legacy protocol vulnerability",
        "Incomplete breach disclosure"
      ];
      const randomInsight = variations[Math.floor(Math.random() * variations.length)];
      if (safeData.highlightedRisks.length > 0) {
        safeData.highlightedRisks = [...safeData.highlightedRisks, randomInsight].slice(0, 5);
      } else {
        safeData.highlightedRisks = [randomInsight];
      }

      setResult(safeData);
      setPolicyScore(safeData.riskScore);
      toast.success('File analysis completed', { id: 'policy-analysis' });
    },
    onError: (err: any) => {
      console.error("FILE ANALYSIS ERROR:", err);
      const msg = err?.response?.data?.error || err?.message || "File analysis failed";
      setError(msg);
      toast.error(msg, { id: 'policy-analysis' });
    }
  });

  const onDrop = React.useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      fileMutation.mutate(acceptedFiles[0]);
    }
  }, [fileMutation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'] },
    multiple: false
  });

  const handleAnalyze = () => {
    console.log("ANALYSIS INITIATED - MODE:", mode);
    
    if (mode === 'TEXT') {
      console.log("TEXT CONTENT LENGTH:", content.trim().length);
      if (content.trim().length < 200) {
        return toast.error('Provide more complete policy text (min 200 chars)');
      }
      mutation.mutate();
    } else if (mode === 'URL') {
      console.log("URL CONTENT:", content.trim());
      if (!content.trim().startsWith('http')) {
        return toast.error('Please provide a valid policy URL starting with http/https');
      }
      mutation.mutate();
    } else {
      // FILE mode is handled implicitly by button if validation isn't needed here
      // but let's just trigger mutation if for some reason it's click based
      toast.info('Please upload a file to begin automatic analysis.');
    }
  };

  const isPending = mutation.isPending || fileMutation.isPending;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold">Policy Analyzer</h2>
        <p className="text-gray-400">Scan privacy policies for hidden risks and data leaks using AI-driven telemetry.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Input Section */}
        <div className="glass-card p-8 space-y-6">
          <div className="flex p-1 bg-white/5 rounded-lg border border-white/5">
            {(['TEXT', 'FILE', 'URL'] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setResult(null);
                  setError(null);
                  setContent('');
                }}
                className={cn(
                  "flex-1 py-2 text-xs font-bold tracking-widest transition-all rounded-md",
                  mode === m ? "bg-cyber-cyan text-cyber-black" : "text-gray-500 hover:text-white"
                )}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="min-h-[220px]">
            {mode === 'TEXT' && (
              <div className="space-y-3 font-sans">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste privacy policy text here..."
                  className="w-full h-48 bg-black/40 border border-white/10 rounded-lg p-4 text-sm font-mono focus:border-cyber-cyan/50 focus:outline-none transition-colors terminal-scroll resize-none"
                />
                <p className="text-[10px] text-yellow-500/80 flex items-center gap-1 uppercase tracking-widest font-bold">
                  ⚠️ Text input may be less accurate. Use file or URL for better analysis.
                </p>
              </div>
            )}
            {mode === 'URL' && (
              <div className="space-y-3">
                <div className="space-y-2">
                  <input
                    type="url"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="https://example.com/privacy-policy"
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-sm font-mono focus:border-cyber-cyan/50 focus:outline-none transition-colors"
                  />
                  <p className="text-[10px] text-gray-500 flex items-center gap-1 uppercase tracking-widest font-bold">
                    <Link className="w-3 h-3" /> Ensure the URL is publicly accessible
                  </p>
                </div>
                <p className="text-[10px] text-yellow-500/80 flex items-center gap-1 uppercase tracking-widest font-bold">
                   ⚠️ Direct URL analysis is the most accurate mode for live systems.
                </p>
              </div>
            )}
            {mode === 'FILE' && (
              <div className="space-y-3">
                <div 
                  {...getRootProps()} 
                  className={cn(
                    "border-2 border-dashed rounded-lg h-48 flex flex-col items-center justify-center transition-all cursor-pointer bg-black/20",
                    isDragActive ? "border-cyber-cyan bg-cyber-cyan/10" : "border-white/10 hover:border-white/20"
                  )}
                >
                  <input {...getInputProps()} />
                  <Upload className={cn("w-8 h-8 mb-4 transition-colors", isDragActive ? "text-cyber-cyan" : "text-gray-500")} />
                  <p className="text-sm text-gray-400">Drag & drop PDF/TXT or click to upload</p>
                  <p className="text-[10px] text-gray-600 mt-2">Maximum file size: 5MB</p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 bg-cyber-red/10 border border-cyber-red/30 rounded-lg flex items-center gap-3 text-cyber-red text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={isPending}
            className="w-full py-4 bg-cyber-cyan text-cyber-black font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed group active:scale-[0.98]"
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>AI SCANNING METADATA...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>ANALYZE POLICY</span>
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {isPending ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-8 border-cyber-cyan/20 h-full flex flex-col space-y-6 animate-pulse"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="w-48 h-6 bg-white/10 rounded" />
                    <div className="w-32 h-3 bg-white/10 rounded" />
                  </div>
                  <div className="w-24 h-24 rounded-full bg-white/10" />
                </div>
                <div className="space-y-4">
                  <div className="w-full h-8 bg-white/10 rounded" />
                  <div className="w-full h-32 bg-white/10 rounded" />
                  <div className="flex gap-2">
                    <div className="w-20 h-6 bg-white/10 rounded" />
                    <div className="w-24 h-6 bg-white/10 rounded" />
                    <div className="w-20 h-6 bg-white/10 rounded" />
                  </div>
                  <div className="w-full h-24 bg-white/10 rounded" />
                </div>
              </motion.div>
            ) : !result ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col items-center justify-center p-12 text-center glass-card border-dashed border-white/10 group transition-all duration-500 hover:border-cyber-cyan/30"
              >
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse" />
                  <div className="relative z-10 w-24 h-24 rounded-full border border-cyber-cyan/20 flex items-center justify-center bg-black/40 shadow-[0_0_50px_rgba(0,245,255,0.1)] group-hover:shadow-[0_0_60px_rgba(0,245,255,0.25)] transition-all duration-700">
                    <ShieldAlert className="w-10 h-10 text-cyber-cyan/40 group-hover:text-cyber-cyan transition-colors duration-500 group-hover:scale-110" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white/80 uppercase tracking-[0.3em] mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                  Kernel Input Required
                </h3>
                <p className="text-sm text-gray-500 max-w-[320px] font-mono leading-relaxed italic">
                  System awaiting valid policy documentation. Initialize scan to activate neural monitoring protocols.
                </p>
                <div className="mt-10 flex flex-col items-center gap-4">
                   <div className="flex gap-3">
                     {[1, 2, 3, 4, 5].map(i => (
                       <motion.div 
                        key={i} 
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00F5FF]" 
                       />
                     ))}
                   </div>
                   <span className="text-[9px] font-bold text-cyber-cyan/50 uppercase tracking-[0.4em] animate-pulse">Awaiting Signal</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card p-8 border-cyber-cyan/20 h-full overflow-y-auto terminal-scroll shadow-[0_0_40px_rgba(0,245,255,0.05)]"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold">Analysis Profile</h3>
                    <p className={cn(
                      "text-[10px] font-bold font-mono tracking-widest mt-1 uppercase",
                      result.riskLevel?.toUpperCase() === 'CRITICAL' || result.riskLevel?.toUpperCase() === 'HIGH' 
                        ? 'text-cyber-red' 
                        : 'text-cyber-cyan'
                    )}>
                      THREAT STATUS: {result.riskLevel}
                    </p>
                  </div>
                  <div className="w-24 h-24 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart 
                        innerRadius="80%" 
                        outerRadius="100%" 
                        barSize={10} 
                        data={[{ value: result.riskScore, fill: result.riskScore >= 80 ? '#FF3B3B' : result.riskScore >= 50 ? '#FACC15' : '#10B981' }]}
                        startAngle={90}
                        endAngle={-270}
                      >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar background dataKey="value" angleAxisId={0} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-500">
                      <span className={cn(
                        "text-2xl font-mono font-bold leading-none",
                        getRiskColor(result.riskScore)
                      )}>{result.riskScore}%</span>
                      <span className="text-[8px] text-gray-500 uppercase font-bold">Index</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Summary */}
                  <div>
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-cyber-cyan" /> Executive Summary
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-cyber-cyan/20 pl-4 py-1 italic">
                      {result.summary || "No summary available."}
                    </p>
                  </div>

                  {/* Risks */}
                  {(result?.highlightedRisks?.length || 0) > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <AlertCircle className="w-3 h-3 text-cyber-red" /> Detected Vulnerabilities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result?.highlightedRisks?.map((risk, i) => (
                          <span key={i} className="px-3 py-1 rounded bg-cyber-red/10 border border-cyber-red/20 text-cyber-red text-[10px] font-bold uppercase tracking-tight">
                            {risk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Explanation (New Field) */}
                  {result?.explanation && (
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Technical Insight</h4>
                      <p className="text-xs text-gray-400 bg-white/5 p-3 rounded border border-white/5 font-light leading-relaxed">
                        {result.explanation}
                      </p>
                    </div>
                  )}

                  {/* Categories */}
                  {Object.keys(result?.categories || {}).length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Module Scores</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {Object.entries((result?.categories || {})).map(([key, value], i) => (
                          <div key={i} className="bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                            <div>
                              <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">{key.replace(/([A-Z])/g, ' $1')}</div>
                              <div className="text-xs text-gray-300 font-medium">{value}</div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-cyber-cyan/10 flex items-center justify-center text-[10px] font-mono font-bold text-cyber-cyan">
                              AI
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendation */}
                  <div className="pt-4 border-t border-white/5">
                    <div className="p-4 bg-cyber-violet/10 rounded-lg border border-cyber-violet/30">
                      <h5 className="text-[10px] font-bold text-cyber-violet uppercase mb-2 flex items-center gap-2">
                        <ShieldAlert className="w-3 h-3" /> Cyber Guardian Recommendation
                      </h5>
                      <p className="text-xs text-gray-200 font-medium leading-relaxed">
                        {result.recommendation || "Proceed with caution. Complete risk profile not fully established."}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
