import { describe, it, expect, beforeEach } from 'vitest';
import { recordService } from '../services/recordService';
import { storageService } from '../services/storageService';
import type { ExerciseLog } from '../types';

describe('Personal Record Detection', () => {
  beforeEach(() => {
    storageService.clear();
  });

  it('returns 0 for unknown exercise', () => {
    expect(recordService.getRecordWeight('unknown')).toBe(0);
  });

  it('updates record when weight exceeds previous', () => {
    const log: ExerciseLog = {
      exerciseId: 'bench-1',
      exerciseName: 'Barbell Bench Press',
      sets: [
        { setNumber: 1, weight: 60, reps: 8 },
        { setNumber: 2, weight: 65, reps: 6 },
      ],
      totalVolume: 870,
      averageWeight: 62.5,
      averageReps: 7,
      maxWeight: 65,
      progressDifference: 5,
      progressStatus: 'improved',
      previousWeight: 60,
      isPersonalRecord: true,
    };

    const record = recordService.updateFromExerciseLog(log, 'workout-1', '2025-06-01');
    expect(record).not.toBeNull();
    expect(record!.weight).toBe(65);
    expect(recordService.getRecordWeight('bench-1')).toBe(65);
  });

  it('does not update when weight is not a PR', () => {
    const log: ExerciseLog = {
      exerciseId: 'bench-1',
      exerciseName: 'Barbell Bench Press',
      sets: [{ setNumber: 1, weight: 50, reps: 8 }],
      totalVolume: 400,
      averageWeight: 50,
      averageReps: 8,
      maxWeight: 50,
      progressDifference: 0,
      progressStatus: 'maintained',
      previousWeight: 50,
      isPersonalRecord: false,
    };

    recordService.updateFromExerciseLog(log, 'w1', '2025-06-01');

    const lowerLog: ExerciseLog = { ...log, maxWeight: 45, isPersonalRecord: false };
    const result = recordService.updateFromExerciseLog(lowerLog, 'w2', '2025-06-02');
    expect(result).toBeNull();
    expect(recordService.getRecordWeight('bench-1')).toBe(50);
  });

  it('finds strongest lift', () => {
    recordService.updateFromExerciseLog(
      {
        exerciseId: 'squat',
        exerciseName: 'Squat',
        sets: [{ setNumber: 1, weight: 100, reps: 5 }],
        totalVolume: 500,
        averageWeight: 100,
        averageReps: 5,
        maxWeight: 100,
        progressDifference: 100,
        progressStatus: 'improved',
        previousWeight: 0,
        isPersonalRecord: true,
      },
      'w1',
      '2025-06-01'
    );

    recordService.updateFromExerciseLog(
      {
        exerciseId: 'curl',
        exerciseName: 'Curl',
        sets: [{ setNumber: 1, weight: 20, reps: 10 }],
        totalVolume: 200,
        averageWeight: 20,
        averageReps: 10,
        maxWeight: 20,
        progressDifference: 20,
        progressStatus: 'improved',
        previousWeight: 0,
        isPersonalRecord: true,
      },
      'w2',
      '2025-06-02'
    );

    const strongest = recordService.getStrongestLift();
    expect(strongest?.exerciseName).toBe('Squat');
    expect(strongest?.weight).toBe(100);
  });
});
