import type { ProgressComparison, ProgressStatus, SetEntry } from '../types';

export function calculateSetVolume(weight: number, reps: number): number {
  return weight * reps;
}

export function calculateTotalVolume(sets: SetEntry[]): number {
  return sets.reduce((total, set) => total + calculateSetVolume(set.weight, set.reps), 0);
}

export function calculateAverageWeight(sets: SetEntry[]): number {
  const validSets = sets.filter((s) => s.weight > 0 || s.reps > 0);
  if (validSets.length === 0) return 0;
  const sum = validSets.reduce((acc, s) => acc + s.weight, 0);
  return Math.round((sum / validSets.length) * 10) / 10;
}

export function calculateAverageReps(sets: SetEntry[]): number {
  const validSets = sets.filter((s) => s.reps > 0);
  if (validSets.length === 0) return 0;
  const sum = validSets.reduce((acc, s) => acc + s.reps, 0);
  return Math.round((sum / validSets.length) * 10) / 10;
}

export function getMaxWeight(sets: SetEntry[]): number {
  if (sets.length === 0) return 0;
  return Math.max(...sets.map((s) => s.weight));
}

export function getProgressStatus(previous: number, current: number): ProgressStatus {
  if (current <= 0 && previous <= 0) return 'none';
  if (current > previous) return 'improved';
  if (current === previous) return 'maintained';
  return 'lower';
}

export function calculateProgressDifference(previous: number, current: number): number {
  return Math.round((current - previous) * 10) / 10;
}

export function compareProgress(previous: number, current: number): ProgressComparison {
  return {
    previousWeight: previous,
    currentWeight: current,
    difference: calculateProgressDifference(previous, current),
    status: getProgressStatus(previous, current),
  };
}

export function isPersonalRecord(currentMax: number, previousRecord: number): boolean {
  return currentMax > previousRecord && currentMax > 0;
}

export function formatWeight(weight: number): string {
  return `${weight} kg`;
}

export function formatRepsRange(min: number, max: number): string {
  if (min === max) return `${min}`;
  return `${min}-${max}`;
}

export function formatSetsReps(sets: number, repsMin: number, repsMax: number): string {
  return `${sets} × ${formatRepsRange(repsMin, repsMax)} Reps`;
}
