import type { ReactNode } from 'react';
import { GlassCard } from './GlassCard';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  accent?: boolean;
  className?: string;
}

export function StatCard({ label, value, icon, accent, className = '' }: StatCardProps) {
  return (
    <GlassCard accent={accent} className={`flex flex-col gap-1 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-revenge-gray uppercase tracking-wider">{label}</span>
        {icon && <span className="text-revenge-red">{icon}</span>}
      </div>
      <span className="text-2xl font-bold text-white">{value}</span>
    </GlassCard>
  );
}
