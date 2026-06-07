import { endOfMonth, endOfWeek, parseISO, startOfMonth, startOfWeek } from 'date-fns';
import type { WorkoutSession } from '../types';
import type { VolumeStats } from '../types';

export function calculateWeeklyVolume(workouts: WorkoutSession[], referenceDate = new Date()): number {
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(referenceDate, { weekStartsOn: 1 });

  return workouts
    .filter((w) => {
      const d = parseISO(w.date);
      return d >= weekStart && d <= weekEnd;
    })
    .reduce((sum, w) => sum + w.totalVolume, 0);
}

export function calculateMonthlyVolume(workouts: WorkoutSession[], referenceDate = new Date()): number {
  const monthStart = startOfMonth(referenceDate);
  const monthEnd = endOfMonth(referenceDate);

  return workouts
    .filter((w) => {
      const d = parseISO(w.date);
      return d >= monthStart && d <= monthEnd;
    })
    .reduce((sum, w) => sum + w.totalVolume, 0);
}

export function getVolumeStats(workouts: WorkoutSession[]): VolumeStats {
  return {
    weekly: calculateWeeklyVolume(workouts),
    monthly: calculateMonthlyVolume(workouts),
  };
}

export function getWeeklyVolumeByDay(workouts: WorkoutSession[]): { day: string; volume: number }[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const referenceDate = new Date();
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });

  return days.map((day, i) => {
    const targetDate = new Date(weekStart);
    targetDate.setDate(weekStart.getDate() + i);
    const dateStr = targetDate.toISOString().split('T')[0];

    const volume = workouts
      .filter((w) => w.date.startsWith(dateStr))
      .reduce((sum, w) => sum + w.totalVolume, 0);

    return { day, volume };
  });
}
