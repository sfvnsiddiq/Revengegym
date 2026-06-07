import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className = '', accent, onClick }: GlassCardProps) {
  return (
    <div
      className={`
        rounded-2xl p-4
        ${accent ? 'glass-red' : 'glass'}
        ${onClick ? 'cursor-pointer active:scale-[0.99] transition-transform' : ''}
        ${className}
      `}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </div>
  );
}
