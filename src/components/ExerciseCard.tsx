import { useMemo } from 'react';
import type { Exercise, SetEntry } from '../types';
import { formatSetsReps, formatWeight, getMaxWeight } from '../utils/calculations';
import { formatTimeAgo } from '../utils/dates';
import { recordService } from '../services/recordService';
import { workoutService } from '../services/workoutService';
import { ProgressIndicator } from './ProgressIndicator';
import { SetTracker } from './SetTracker';
import { GlassCard } from './ui/GlassCard';

interface ExerciseCardProps {
  exercise: Exercise;
  sets: SetEntry[];
  onSetsChange: (sets: SetEntry[]) => void;
}

export function ExerciseCard({ exercise, sets, onSetsChange }: ExerciseCardProps) {
  const lastWorkout = workoutService.getLastWorkoutForExercise(exercise.id);
  const previousWeight = lastWorkout?.log.maxWeight ?? exercise.defaultWeight;
  const recordWeight = recordService.getRecordWeight(exercise.id);
  const currentMax = getMaxWeight(sets);

  const progress = useMemo(
    () => ({
      previousWeight,
      currentWeight: currentMax,
      difference: Math.round((currentMax - previousWeight) * 10) / 10,
      status:
        currentMax > previousWeight
          ? ('improved' as const)
          : currentMax === previousWeight && currentMax > 0
            ? ('maintained' as const)
            : currentMax < previousWeight && currentMax > 0
              ? ('lower' as const)
              : ('none' as const),
    }),
    [previousWeight, currentMax]
  );

  return (
    <GlassCard className="space-y-4 animate-fade-in">
      <div>
        <h3 className="text-base font-bold text-white">{exercise.name}</h3>
        <p className="text-sm text-revenge-gray mt-0.5">
          {formatSetsReps(exercise.sets, exercise.repsMin, exercise.repsMax)}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-black/30 rounded-lg p-2">
          <p className="text-[10px] text-revenge-gray uppercase">Last Workout</p>
          <p className="text-sm font-semibold text-white mt-0.5">
            {formatWeight(previousWeight)}
          </p>
        </div>
        <div className="bg-black/30 rounded-lg p-2">
          <p className="text-[10px] text-revenge-gray uppercase">Last Performed</p>
          <p className="text-sm font-semibold text-white mt-0.5">
            {lastWorkout ? formatTimeAgo(lastWorkout.date) : 'Never'}
          </p>
        </div>
        <div className="bg-black/30 rounded-lg p-2">
          <p className="text-[10px] text-revenge-gray uppercase">Personal Record</p>
          <p className="text-sm font-semibold text-revenge-red mt-0.5">
            {recordWeight > 0 ? formatWeight(recordWeight) : '—'}
          </p>
        </div>
      </div>

      <ProgressIndicator {...progress} />

      <SetTracker
        sets={sets}
        onChange={onSetsChange}
        prescribedSets={exercise.sets}
      />
    </GlassCard>
  );
}
