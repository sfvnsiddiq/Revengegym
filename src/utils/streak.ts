import { format, parseISO, subDays, isSameDay } from 'date-fns';
import type { WorkoutSession } from '../types';

export function calculateStreak(workouts: WorkoutSession[]): number {
  if (workouts.length === 0) return 0;

  const uniqueDates = [
    ...new Set(
      workouts.map((w) => format(parseISO(w.date), 'yyyy-MM-dd'))
    ),
  ].sort((a, b) => b.localeCompare(a));

  let streak = 0;
  let checkDate = new Date();

  const hasWorkoutToday = uniqueDates.some((d) =>
    isSameDay(parseISO(d), checkDate)
  );

  if (!hasWorkoutToday) {
    checkDate = subDays(checkDate, 1);
  }

  for (let i = 0; i < uniqueDates.length; i++) {
    const expected = format(checkDate, 'yyyy-MM-dd');
    if (uniqueDates.includes(expected)) {
      streak++;
      checkDate = subDays(checkDate, 1);
    } else {
      break;
    }
  }

  return streak;
}

export function getTotalWorkouts(workouts: WorkoutSession[]): number {
  return workouts.length;
}

export function getWeeklyCompletion(workouts: WorkoutSession[]): number {
  const today = new Date();
  const startOfWeek = subDays(today, today.getDay() === 0 ? 6 : today.getDay() - 1);

  const trainingDays = ['push', 'pull', 'legs', 'push', 'pull', 'legs'];
  const weekWorkouts = workouts.filter((w) => {
    const d = parseISO(w.date);
    return d >= startOfWeek && d <= today && w.workoutType !== 'rest';
  });

  const completedTypes = new Set(weekWorkouts.map((w) => w.workoutType));
  const completed = trainingDays.filter((t) => completedTypes.has(t as 'push' | 'pull' | 'legs')).length;

  return Math.round((completed / trainingDays.length) * 100);
}
