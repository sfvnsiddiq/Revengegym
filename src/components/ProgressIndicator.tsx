import type { ProgressStatus } from '../types';
import { formatWeight } from '../utils/calculations';
import { GlassCard } from './ui/GlassCard';

interface ProgressIndicatorProps {
  previousWeight: number;
  currentWeight: number;
  difference: number;
  status: ProgressStatus;
}

const statusConfig = {
  improved: {
    color: 'text-revenge-green',
    bg: 'bg-revenge-green/10 border-revenge-green/30',
    arrow: '⬆',
    label: 'Improved',
  },
  maintained: {
    color: 'text-revenge-yellow',
    bg: 'bg-revenge-yellow/10 border-revenge-yellow/30',
    arrow: '➡',
    label: 'Maintained',
  },
  lower: {
    color: 'text-revenge-red-light',
    bg: 'bg-revenge-red/10 border-revenge-red/30',
    arrow: '⬇',
    label: 'Lower',
  },
  none: {
    color: 'text-revenge-gray',
    bg: 'bg-white/5 border-revenge-border',
    arrow: '—',
    label: 'First Session',
  },
};

export function ProgressIndicator({
  previousWeight,
  currentWeight,
  difference,
  status,
}: ProgressIndicatorProps) {
  const config = statusConfig[status];

  return (
    <GlassCard className={`border ${config.bg} !p-3`}>
      <p className="text-xs text-revenge-gray mb-2">
        {previousWeight > 0
          ? `🔥 Last time you lifted ${formatWeight(previousWeight)}. Try to beat it today.`
          : '🎯 Set your baseline today. Every rep counts.'}
      </p>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-revenge-gray">{formatWeight(previousWeight)}</span>
          <span className="text-revenge-gray">→</span>
          <span className="font-semibold text-white">{formatWeight(currentWeight)}</span>
        </div>

        <div className={`flex items-center gap-1 text-sm font-medium ${config.color}`}>
          <span>{config.arrow}</span>
          {status !== 'none' && difference !== 0 && (
            <span>{difference > 0 ? `+${difference}` : difference} kg</span>
          )}
          <span className="text-xs">{config.label}</span>
        </div>
      </div>
    </GlassCard>
  );
}
