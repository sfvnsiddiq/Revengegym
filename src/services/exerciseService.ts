import { DEFAULT_EXERCISES } from '../data/defaultExercises';
import type { Exercise, WorkoutType } from '../types';
import { generateId } from '../utils/dates';
import { STORAGE_KEYS, storageService } from './storageService';

export const exerciseService = {
  getAll(): Exercise[] {
    const stored = storageService.get<Exercise[]>(STORAGE_KEYS.EXERCISES);
    if (!stored || stored.length === 0) {
      storageService.set(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
      return DEFAULT_EXERCISES;
    }
    return stored;
  },

  getByWorkoutType(type: WorkoutType): Exercise[] {
    return this.getAll()
      .filter((e) => e.workoutType === type)
      .sort((a, b) => a.order - b.order);
  },

  getById(id: string): Exercise | undefined {
    return this.getAll().find((e) => e.id === id);
  },

  add(exercise: Omit<Exercise, 'id'>): Exercise {
    const newExercise: Exercise = { ...exercise, id: generateId() };
    const all = this.getAll();
    storageService.set(STORAGE_KEYS.EXERCISES, [...all, newExercise]);
    return newExercise;
  },

  update(id: string, updates: Partial<Omit<Exercise, 'id'>>): Exercise | null {
    const all = this.getAll();
    const index = all.findIndex((e) => e.id === id);
    if (index === -1) return null;
    const updated = { ...all[index], ...updates };
    all[index] = updated;
    storageService.set(STORAGE_KEYS.EXERCISES, all);
    return updated;
  },

  delete(id: string): boolean {
    const all = this.getAll();
    const filtered = all.filter((e) => e.id !== id);
    if (filtered.length === all.length) return false;
    storageService.set(STORAGE_KEYS.EXERCISES, filtered);
    return true;
  },

  resetToDefaults(): Exercise[] {
    storageService.set(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
    return DEFAULT_EXERCISES;
  },
};
