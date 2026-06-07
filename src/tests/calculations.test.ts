import { describe, it, expect } from 'vitest';
import {
  calculateSetVolume,
  calculateTotalVolume,
  calculateAverageWeight,
  calculateAverageReps,
  getMaxWeight,
  getProgressStatus,
  calculateProgressDifference,
  compareProgress,
  isPersonalRecord,
  formatWeight,
  formatSetsReps,
} from '../utils/calculations';
import type { SetEntry } from '../types';

describe('calculateSetVolume', () => {
  it('calculates weight × reps', () => {
    expect(calculateSetVolume(50, 10)).toBe(500);
    expect(calculateSetVolume(0, 10)).toBe(0);
    expect(calculateSetVolume(20, 0)).toBe(0);
  });
});

describe('calculateTotalVolume', () => {
  it('sums volume across all sets', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 50, reps: 10 },
      { setNumber: 2, weight: 50, reps: 8 },
      { setNumber: 3, weight: 45, reps: 8 },
    ];
    expect(calculateTotalVolume(sets)).toBe(50 * 10 + 50 * 8 + 45 * 8);
  });

  it('returns 0 for empty sets', () => {
    expect(calculateTotalVolume([])).toBe(0);
  });
});

describe('calculateAverageWeight', () => {
  it('calculates average weight across valid sets', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 50, reps: 10 },
      { setNumber: 2, weight: 60, reps: 8 },
    ];
    expect(calculateAverageWeight(sets)).toBe(55);
  });

  it('ignores sets with zero weight and reps', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 40, reps: 10 },
      { setNumber: 2, weight: 0, reps: 0 },
    ];
    expect(calculateAverageWeight(sets)).toBe(40);
  });
});

describe('calculateAverageReps', () => {
  it('calculates average reps', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 50, reps: 10 },
      { setNumber: 2, weight: 50, reps: 8 },
    ];
    expect(calculateAverageReps(sets)).toBe(9);
  });
});

describe('getMaxWeight', () => {
  it('returns highest weight from sets', () => {
    const sets: SetEntry[] = [
      { setNumber: 1, weight: 50, reps: 10 },
      { setNumber: 2, weight: 60, reps: 8 },
      { setNumber: 3, weight: 55, reps: 8 },
    ];
    expect(getMaxWeight(sets)).toBe(60);
  });

  it('returns 0 for empty sets', () => {
    expect(getMaxWeight([])).toBe(0);
  });
});

describe('Progressive Overload - getProgressStatus', () => {
  it('returns improved when current > previous', () => {
    expect(getProgressStatus(15, 17.5)).toBe('improved');
  });

  it('returns maintained when current === previous', () => {
    expect(getProgressStatus(15, 15)).toBe('maintained');
  });

  it('returns lower when current < previous', () => {
    expect(getProgressStatus(20, 17.5)).toBe('lower');
  });

  it('returns none when both are zero', () => {
    expect(getProgressStatus(0, 0)).toBe('none');
  });
});

describe('calculateProgressDifference', () => {
  it('calculates positive difference', () => {
    expect(calculateProgressDifference(15, 17.5)).toBe(2.5);
  });

  it('calculates negative difference', () => {
    expect(calculateProgressDifference(20, 17.5)).toBe(-2.5);
  });

  it('returns 0 for same weight', () => {
    expect(calculateProgressDifference(15, 15)).toBe(0);
  });
});

describe('compareProgress', () => {
  it('returns full comparison object', () => {
    const result = compareProgress(15, 17.5);
    expect(result).toEqual({
      previousWeight: 15,
      currentWeight: 17.5,
      difference: 2.5,
      status: 'improved',
    });
  });
});

describe('isPersonalRecord', () => {
  it('returns true when current exceeds previous record', () => {
    expect(isPersonalRecord(20, 17.5)).toBe(true);
  });

  it('returns false when current equals previous record', () => {
    expect(isPersonalRecord(17.5, 17.5)).toBe(false);
  });

  it('returns false when current is zero', () => {
    expect(isPersonalRecord(0, 0)).toBe(false);
  });

  it('returns false when current is below record', () => {
    expect(isPersonalRecord(15, 20)).toBe(false);
  });
});

describe('formatting', () => {
  it('formats weight with kg suffix', () => {
    expect(formatWeight(17.5)).toBe('17.5 kg');
  });

  it('formats sets and reps', () => {
    expect(formatSetsReps(4, 6, 8)).toBe('4 × 6-8 Reps');
    expect(formatSetsReps(3, 5, 5)).toBe('3 × 5 Reps');
  });
});
