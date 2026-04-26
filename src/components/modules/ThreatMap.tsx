import React from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from "react-simple-maps";
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface Threat {
  id: string;
  source: [number, number];
  target: [number, number];
  sourceName: string;
  targetName: string;
  type: 'attack' | 'monitor' | 'suspicious';
  app: string;
  timestamp: number;
}

const COUNTRIES = [
  { name: "USA", coords: [-100, 40] },
  { name: "India", coords: [78, 20] },
  { name: "China", coords: [104, 35] },
  { name: "Germany", coords: [10, 51] },
  { name: "Brazil", coords: [-55, -10] },
  { name: "Australia", coords: [133, -25] },
  { name: "Russia", coords: [105, 61] },
  { name: "South Africa", coords: [24, -28] },
  { name: "UK", coords: [-2, 54] },
  { name: "Japan", coords: [138, 36] },
];

export const ThreatMap: React.FC = () => {
  const [threats, setThreats] = React.useState<Threat[]>([]);
  const [hoveredThreat, setHoveredThreat] = React.useState<Threat | null>(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const source = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      let target = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      while (target.name === source.name) {
        target = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      }

      const types: Threat['type'][] = ['attack', 'monitor', 'suspicious'];
      const apps = ['Fake VPN Pro+', 'Battery Booster X', 'WhatsApp Clone', 'System Optimizer', 'SafeBrowser'];

      const newThreat: Threat = {
        id: Math.random().toString(36).substr(2, 9),
        source: source.coords as [number, number],
        target: target.coords as [number, number],
        sourceName: source.name,
        targetName: target.name,
        type: types[Math.floor(Math.random() * types.length)],
        app: apps[Math.floor(Math.random() * apps.length)],
        timestamp: Date.now(),
      };

      setThreats(prev => [...prev.slice(-15), newThreat]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full bg-cyber-black/40 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm">
      <div className="absolute top-6 left-8 z-10">
        <h3 className="text-sm font-black text-cyber-cyan uppercase tracking-[0.3em] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
          Global Neural Vectoring
        </h3>
        <p className="text-[10px] text-gray-500 font-mono mt-1">REAL-TIME ATTACK SURFACE MONITORING</p>
      </div>

      <ComposableMap
        projectionConfig={{ scale: 180 }}
        className="w-full h-full"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#111827"
                stroke="#1F2937"
                strokeWidth={0.5}
                style={{
                  default: { outline: "none" },
                  hover: { fill: "#1F2937", outline: "none" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        <AnimatePresence>
          {threats.map((threat) => (
            <React.Fragment key={threat.id}>
              <Line
                from={threat.source}
                to={threat.target}
                stroke={
                  threat.type === 'attack' ? '#FF3B3B' : 
                  threat.type === 'monitor' ? '#00F5FF' : '#B026FF'
                }
                strokeWidth={1.5}
                strokeLinecap="round"
                className="opacity-40"
              />
              
              <Marker coordinates={threat.target}>
                <motion.circle
                  initial={{ r: 0, opacity: 0 }}
                  animate={{ r: [0, 8, 4], opacity: [0, 1, 0.6] }}
                  exit={{ opacity: 0 }}
                  fill={
                    threat.type === 'attack' ? '#FF3B3B' : 
                    threat.type === 'monitor' ? '#00F5FF' : '#B026FF'
                  }
                  onMouseEnter={() => setHoveredThreat(threat)}
                  onMouseLeave={() => setHoveredThreat(null)}
                  className="cursor-crosshair"
                />
              </Marker>
            </React.Fragment>
          ))}
        </AnimatePresence>
      </ComposableMap>

      {/* Tooltip */}
      <AnimatePresence>
        {hoveredThreat && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-8 left-8 p-4 glass-card border border-cyber-cyan/30 z-20 min-w-[200px]"
          >
            <div className="flex justify-between items-start mb-2">
              <span className={cn(
                "text-[10px] font-black uppercase px-2 py-0.5 rounded",
                hoveredThreat.type === 'attack' ? 'bg-cyber-red/20 text-cyber-red' : 
                hoveredThreat.type === 'monitor' ? 'bg-cyber-cyan/20 text-cyber-cyan' : 'bg-cyber-violet/20 text-cyber-violet'
              )}>
                {hoveredThreat.type} detected
              </span>
              <span className="text-[9px] font-mono text-gray-500">SEC_ALPHA_09</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-gray-500">SOURCE:</span>
                <span className="text-white font-bold">{hoveredThreat.sourceName}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-gray-500">TARGET:</span>
                <span className="text-white font-bold">{hoveredThreat.targetName}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-gray-500">VECTOR:</span>
                <span className="text-cyber-cyan font-bold">{hoveredThreat.app}</span>
              </div>
              <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center text-[10px]">
                <span className="text-gray-500">RISK INDEX:</span>
                <span className="text-cyber-red font-mono font-black">HIGH</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 right-8 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-red" />
          <span className="text-xs text-gray-400 font-mono">ATTACK</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-cyan" />
          <span className="text-xs text-gray-400 font-mono">NEURAL SCAN</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-violet" />
          <span className="text-xs text-gray-400 font-mono">ANOMALY</span>
        </div>
      </div>
    </div>
  );
};
