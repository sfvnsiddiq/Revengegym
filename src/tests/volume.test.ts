import { describe, it, expect } from 'vitest';
import { calculateWeeklyVolume, calculateMonthlyVolume, getVolumeStats } from '../utils/volume';
import type { WorkoutSession } from '../types';

function makeSession(date: string, volume: number): WorkoutSession {
  return {
    id: `w-${date}`,
    date: new Date(date).toISOString(),
    workoutType: 'push',
    exercises: [],
    totalVolume: volume,
    completedAt: new Date(date).toISOString(),
  };
}

describe('Workout Volume Calculation', () => {
  const refDate = new Date('2025-06-04');

  it('calculates weekly volume', () => {
    const workouts = [
      makeSession('2025-06-02', 5000),
      makeSession('2025-06-03', 3000),
      makeSession('2025-05-20', 8000),
    ];
    expect(calculateWeeklyVolume(workouts, refDate)).toBe(8000);
  });

  it('calculates monthly volume', () => {
    const workouts = [
      makeSession('2025-06-01', 5000),
      makeSession('2025-06-15', 3000),
      makeSession('2025-05-20', 8000),
    ];
    expect(calculateMonthlyVolume(workouts, refDate)).toBe(8000);
  });

  it('returns volume stats', () => {
    const workouts = [makeSession('2025-06-03', 4000)];
    const stats = getVolumeStats(workouts);
    expect(stats.weekly).toBeGreaterThanOrEqual(0);
    expect(stats.monthly).toBeGreaterThanOrEqual(0);
  });
});
