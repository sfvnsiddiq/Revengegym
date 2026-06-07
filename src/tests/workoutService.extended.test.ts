import { describe, it, expect, beforeEach } from 'vitest';
import { workoutService } from '../services/workoutService';
import { storageService } from '../services/storageService';
import type { SetEntry } from '../types';

describe('workoutService extended', () => {
  beforeEach(() => {
    storageService.clear();
  });

  it('gets last weight for exercise', () => {
    expect(workoutService.getLastWeightForExercise('unknown')).toBe(0);

    const sets: SetEntry[] = [{ setNumber: 1, weight: 60, reps: 8 }];
    const log = workoutService.buildExerciseLog('ex-1', 'Bench', sets, 0);
    workoutService.completeWorkout('push', [log]);

    expect(workoutService.getLastWeightForExercise('ex-1')).toBe(60);
  });

  it('gets last workout for exercise', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    const log = workoutService.buildExerciseLog('ex-1', 'Bench', sets, 0);
    workoutService.completeWorkout('push', [log]);

    const last = workoutService.getLastWorkoutForExercise('ex-1');
    expect(last).not.toBeNull();
    expect(last!.log.maxWeight).toBe(50);
  });

  it('filters workouts by type', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    workoutService.completeWorkout('push', [
      workoutService.buildExerciseLog('ex-1', 'Bench', sets, 0),
    ]);
    workoutService.completeWorkout('pull', [
      workoutService.buildExerciseLog('ex-2', 'Row', sets, 0),
    ]);

    expect(workoutService.getWorkoutsByType('push')).toHaveLength(1);
    expect(workoutService.getWorkoutsByType('pull')).toHaveLength(1);
  });

  it('searches exercises', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    workoutService.completeWorkout('push', [
      workoutService.buildExerciseLog('ex-1', 'Barbell Bench Press', sets, 0),
    ]);

    expect(workoutService.searchExercises('bench').length).toBeGreaterThan(0);
    expect(workoutService.searchExercises('xyz')).toHaveLength(0);
  });

  it('calculates most improved exercise', () => {
    const sets1: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    const sets2: SetEntry[] = [{ setNumber: 1, weight: 55, reps: 8 }];

    workoutService.completeWorkout('push', [
      workoutService.buildExerciseLog('ex-1', 'Bench', sets1, 0),
    ]);
    workoutService.completeWorkout('push', [
      workoutService.buildExerciseLog('ex-1', 'Bench', sets2, 50),
    ]);

    const improved = workoutService.getMostImprovedExercise();
    expect(improved?.exerciseName).toBe('Bench');
    expect(improved?.improvement).toBeGreaterThan(0);
  });

  it('deletes workout', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 50, reps: 8 }];
    const { session } = workoutService.completeWorkout('push', [
      workoutService.buildExerciseLog('ex-1', 'Bench', sets, 0),
    ]);

    expect(workoutService.deleteWorkout(session.id)).toBe(true);
    expect(workoutService.getHistory()).toHaveLength(0);
    expect(workoutService.deleteWorkout('unknown')).toBe(false);
  });

  it('detects personal record on completion', () => {
    const sets: SetEntry[] = [{ setNumber: 1, weight: 100, reps: 5 }];
    const log = workoutService.buildExerciseLog('ex-pr', 'Deadlift', sets, 0);
    const { newRecords } = workoutService.completeWorkout('pull', [log]);
    expect(newRecords.length).toBe(1);
    expect(newRecords[0]).toContain('100');
  });
});
