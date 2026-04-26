import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRiskColor(score: number): string {
  if (score >= 70) return "text-cyber-red";
  if (score >= 30) return "text-yellow-400";
  return "text-green-500";
}

export function getRiskStyles(score: number): string {
  if (score >= 70) {
    return "text-cyber-red border-cyber-red/30 bg-cyber-red/5 shadow-[0_0_20px_rgba(255,59,59,0.1)]";
  }
  if (score >= 30) {
    return "text-yellow-400 border-yellow-500/30 bg-yellow-500/5 shadow-[0_0_20px_rgba(250,204,21,0.1)]";
  }
  return "text-green-500 border-green-500/30 bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.1)]";
}

export function getRiskLevel(score: number): 'SAFE' | 'MEDIUM' | 'HIGH' | 'CRITICAL' {
  if (score >= 90) return 'CRITICAL';
  if (score >= 70) return 'HIGH';
  if (score >= 30) return 'MEDIUM';
  return 'SAFE';
}

export function getRiskBg(score: number): string {
  if (score >= 70) return "bg-cyber-red";
  if (score >= 30) return "bg-yellow-400";
  return "bg-green-500";
}
