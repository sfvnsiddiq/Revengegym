import { describe, it, expect } from 'vitest';
import { calculateStreak, getTotalWorkouts, getWeeklyCompletion } from '../utils/streak';
import type { WorkoutSession } from '../types';

function makeWorkout(date: string, type: 'push' | 'pull' | 'legs' = 'push'): WorkoutSession {
  return {
    id: `workout-${date}`,
    date: new Date(date).toISOString(),
    workoutType: type,
    exercises: [],
    totalVolume: 1000,
    completedAt: new Date(date).toISOString(),
  };
}

describe('calculateStreak', () => {
  it('returns 0 for no workouts', () => {
    expect(calculateStreak([])).toBe(0);
  });

  it('returns 1 for workout today only', () => {
    const today = new Date().toISOString();
    expect(calculateStreak([makeWorkout(today)])).toBe(1);
  });

  it('counts consecutive days', () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

    const workouts = [
      makeWorkout(today.toISOString()),
      makeWorkout(yesterday.toISOString()),
      makeWorkout(twoDaysAgo.toISOString()),
    ];
    expect(calculateStreak(workouts)).toBe(3);
  });

  it('breaks streak on gap', () => {
    const today = new Date();
    const threeDaysAgo = new Date(today);
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

    const workouts = [
      makeWorkout(today.toISOString()),
      makeWorkout(threeDaysAgo.toISOString()),
    ];
    expect(calculateStreak(workouts)).toBe(1);
  });
});

describe('getTotalWorkouts', () => {
  it('returns count of workouts', () => {
    expect(getTotalWorkouts([])).toBe(0);
    expect(getTotalWorkouts([makeWorkout('2025-01-01'), makeWorkout('2025-01-02')])).toBe(2);
  });
});

describe('getWeeklyCompletion', () => {
  it('returns 0 with no workouts', () => {
    expect(getWeeklyCompletion([])).toBe(0);
  });

  it('calculates percentage based on training days', () => {
    const today = new Date().toISOString();
    const workouts = [makeWorkout(today, 'push')];
    const result = getWeeklyCompletion(workouts);
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(100);
  });
});
