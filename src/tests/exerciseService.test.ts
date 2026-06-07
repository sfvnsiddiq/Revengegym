import { describe, it, expect, beforeEach } from 'vitest';
import { exerciseService } from '../services/exerciseService';
import { storageService } from '../services/storageService';

describe('exerciseService', () => {
  beforeEach(() => {
    storageService.clear();
  });

  it('initializes with default exercises', () => {
    const exercises = exerciseService.getAll();
    expect(exercises.length).toBeGreaterThan(0);
    expect(exercises.some((e) => e.name === 'Barbell Bench Press')).toBe(true);
  });

  it('filters by workout type', () => {
    const push = exerciseService.getByWorkoutType('push');
    expect(push.every((e) => e.workoutType === 'push')).toBe(true);
    expect(push.length).toBe(6);
  });

  it('gets exercise by id', () => {
    const all = exerciseService.getAll();
    const found = exerciseService.getById(all[0].id);
    expect(found?.id).toBe(all[0].id);
  });

  it('adds a new exercise', () => {
    const added = exerciseService.add({
      name: 'Test Exercise',
      workoutType: 'push',
      sets: 3,
      repsMin: 8,
      repsMax: 10,
      defaultWeight: 20,
      order: 99,
    });
    expect(added.id).toBeDefined();
    expect(exerciseService.getById(added.id)?.name).toBe('Test Exercise');
  });

  it('updates an exercise', () => {
    const all = exerciseService.getAll();
    const updated = exerciseService.update(all[0].id, { defaultWeight: 100 });
    expect(updated?.defaultWeight).toBe(100);
  });

  it('returns null when updating unknown exercise', () => {
    expect(exerciseService.update('unknown', { name: 'X' })).toBeNull();
  });

  it('deletes an exercise', () => {
    const all = exerciseService.getAll();
    const id = all[0].id;
    expect(exerciseService.delete(id)).toBe(true);
    expect(exerciseService.getById(id)).toBeUndefined();
  });

  it('returns false when deleting unknown exercise', () => {
    expect(exerciseService.delete('unknown')).toBe(false);
  });

  it('resets to defaults', () => {
    exerciseService.add({
      name: 'Custom',
      workoutType: 'push',
      sets: 1,
      repsMin: 1,
      repsMax: 1,
      defaultWeight: 0,
      order: 100,
    });
    const defaults = exerciseService.resetToDefaults();
    expect(defaults.some((e) => e.name === 'Custom')).toBe(false);
  });
});
