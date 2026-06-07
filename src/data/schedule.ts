import type { WeeklySchedule } from '../types';

export const WEEKLY_SCHEDULE: WeeklySchedule[] = [
  { day: 1, dayName: 'Monday', workoutType: 'push', label: 'Push' },
  { day: 2, dayName: 'Tuesday', workoutType: 'pull', label: 'Pull' },
  { day: 3, dayName: 'Wednesday', workoutType: 'legs', label: 'Legs' },
  { day: 4, dayName: 'Thursday', workoutType: 'push', label: 'Push' },
  { day: 5, dayName: 'Friday', workoutType: 'pull', label: 'Pull' },
  { day: 6, dayName: 'Saturday', workoutType: 'legs', label: 'Legs' },
  { day: 0, dayName: 'Sunday', workoutType: 'rest', label: 'Rest' },
];

export function getTodaySchedule(): WeeklySchedule {
  const today = new Date().getDay();
  return WEEKLY_SCHEDULE.find((s) => s.day === today) ?? WEEKLY_SCHEDULE[6];
}
