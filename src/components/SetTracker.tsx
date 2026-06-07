import type { SetEntry } from '../types';
import { Input } from './ui/Input';

interface SetTrackerProps {
  sets: SetEntry[];
  onChange: (sets: SetEntry[]) => void;
  prescribedSets: number;
}

export function SetTracker({ sets, onChange, prescribedSets }: SetTrackerProps) {
  const updateSet = (index: number, field: 'weight' | 'reps', value: number) => {
    const updated = [...sets];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {Array.from({ length: prescribedSets }).map((_, i) => {
        const set = sets[i] ?? { setNumber: i + 1, weight: 0, reps: 0 };
        return (
          <div key={i} className="flex items-end gap-3">
            <span className="text-xs text-revenge-gray font-medium w-12 pb-2.5">
              Set {i + 1}
            </span>
            <div className="flex-1 grid grid-cols-2 gap-2">
              <Input
                label="Weight"
                type="number"
                inputMode="decimal"
                min={0}
                step={0.5}
                suffix="kg"
                value={set.weight || ''}
                onChange={(e) => updateSet(i, 'weight', parseFloat(e.target.value) || 0)}
                placeholder="0"
              />
              <Input
                label="Reps"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={set.reps || ''}
                onChange={(e) => updateSet(i, 'reps', parseInt(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
