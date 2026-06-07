import { describe, it, expect, beforeEach } from 'vitest';
import { workoutService } from '../services/workoutService';
import { storageService } from '../services/storageService';
import type { SetEntry } from '../types';

describe('workoutService', () => {
  beforeEach(() => {
    storageService.clear();
  });

  it('builds exercise log with correct calculations', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 50, reps: 10 },
      { setNumber: 2, weight: 55, reps: 8 },
    ];

    const log = workoutService.buildExerciseLog('ex-1', 'Bench Press', sets, 45);

    expect(log.totalVolume).toBe(50 * 10 + 55 * 8);
    expect(log.maxWeight).toBe(55);
    expect(log.progressStatus).toBe('improved');
    expect(log.progressDifference).toBe(10);
    expect(log.averageWeight).toBe(52.5);
    expect(log.averageReps).toBe(9);
  });

  it('completes workout and stores in history', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 60, reps: 8 }];
    const log = workoutService.buildExerciseLog('ex-1', 'Bench Press', sets, 0);

    const { session, newRecords } = workoutService.completeWorkout('push', [log]);

    expect(session.workoutType).toBe('push');
    expect(session.totalVolume).toBe(480);
    expect(workoutService.getHistory()).toHaveLength(1);
    expect(newRecords.length).toBeGreaterThanOrEqual(0);
  });

  it('tracks exercise progression', () => {
    const sets1: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    const sets2: SetEntry[] = [{ setNumber: 1, weight: 55, reps: 8 }];

    const log1 = workoutService.buildExerciseLog('ex-1', 'Barbell Bench Press', sets1, 0);
    workoutService.completeWorkout('push', [log1]);

    const log2 = workoutService.buildExerciseLog('ex-1', 'Barbell Bench Press', sets2, 50);
    workoutService.completeWorkout('push', [log2]);

    const progression = workoutService.getExerciseProgression('Barbell Bench Press');
    expect(progression).toHaveLength(2);
    expect(progression.map((p) => p.weight).sort((a, b) => a - b)).toEqual([50, 55]);
  });
});
