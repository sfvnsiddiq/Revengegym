import { describe, it, expect } from 'vitest';
import { formatDate, formatDateShort, formatTimeAgo, generateId } from '../utils/dates';
import { getDailyQuote } from '../utils/quotes';
import { getTodaySchedule } from '../data/schedule';
import { getWeeklyVolumeByDay } from '../utils/volume';
import type { WorkoutSession } from '../types';

describe('dates utils', () => {
  it('formats dates', () => {
    const iso = '2025-06-01T10:00:00.000Z';
    expect(formatDate(iso)).toContain('2025');
    expect(formatDateShort(iso)).toContain('Jun');
    expect(formatTimeAgo(iso)).toBeTruthy();
  });

  it('generates unique ids', () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });
});

describe('quotes utils', () => {
  it('returns same quote for same day', () => {
    const today = new Date().toISOString().split('T')[0];
    const result = getDailyQuote(today, 5);
    expect(result.index).toBe(5);
    expect(result.date).toBe(today);
  });

  it('rotates quote on new day', () => {
    const result = getDailyQuote('2020-01-01', 0);
    expect(result.index).toBe(1);
    expect(result.quote).toBeTruthy();
  });
});

describe('schedule utils', () => {
  it('returns today schedule', () => {
    const schedule = getTodaySchedule();
    expect(schedule).toHaveProperty('workoutType');
    expect(schedule).toHaveProperty('label');
  });
});

describe('getWeeklyVolumeByDay', () => {
  it('returns volume for each day of week', () => {
    const workouts: WorkoutSession[] = [];
    const result = getWeeklyVolumeByDay(workouts);
    expect(result).toHaveLength(7);
    expect(result[0]).toHaveProperty('day');
    expect(result[0]).toHaveProperty('volume');
  });
});
