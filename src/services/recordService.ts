import type { ExerciseLog, PersonalRecord } from '../types';
import { isPersonalRecord } from '../utils/calculations';
import { STORAGE_KEYS, storageService } from './storageService';

export const recordService = {
  getAll(): PersonalRecord[] {
    return storageService.get<PersonalRecord[]>(STORAGE_KEYS.PERSONAL_RECORDS) ?? [];
  },

  getByExerciseId(exerciseId: string): PersonalRecord | undefined {
    return this.getAll().find((r) => r.exerciseId === exerciseId);
  },

  getRecordWeight(exerciseId: string): number {
    return this.getByExerciseId(exerciseId)?.weight ?? 0;
  },

  updateFromExerciseLog(log: ExerciseLog, workoutId: string, date: string): PersonalRecord | null {
    const currentRecord = this.getByExerciseId(log.exerciseId);
    const maxWeight = log.maxWeight;

    if (!isPersonalRecord(maxWeight, currentRecord?.weight ?? 0)) {
      return null;
    }

    const bestSet = log.sets.reduce((best, set) =>
      set.weight > best.weight ? set : best,
      log.sets[0] ?? { setNumber: 1, weight: 0, reps: 0 }
    );

    const newRecord: PersonalRecord = {
      exerciseId: log.exerciseId,
      exerciseName: log.exerciseName,
      weight: maxWeight,
      reps: bestSet.reps,
      volume: log.totalVolume,
      date,
      workoutId,
    };

    const all = this.getAll().filter((r) => r.exerciseId !== log.exerciseId);
    all.push(newRecord);
    storageService.set(STORAGE_KEYS.PERSONAL_RECORDS, all);
    return newRecord;
  },

  getStrongestLift(): PersonalRecord | null {
    const records = this.getAll();
    if (records.length === 0) return null;
    return records.reduce((best, r) => (r.weight > best.weight ? r : best), records[0]);
  },
};
