import type { Exercise } from '../types';

const uid = (prefix: string, n: number) => `${prefix}-${n}`;

export const DEFAULT_EXERCISES: Exercise[] = [
  // Push Day
  { id: uid('push', 1), name: 'Barbell Bench Press', workoutType: 'push', sets: 4, repsMin: 6, repsMax: 8, defaultWeight: 15, order: 1 },
  { id: uid('push', 2), name: 'Incline Dumbbell Press', workoutType: 'push', sets: 3, repsMin: 8, repsMax: 10, defaultWeight: 17.5, order: 2 },
  { id: uid('push', 3), name: 'Overhead Press', workoutType: 'push', sets: 3, repsMin: 6, repsMax: 8, defaultWeight: 0, order: 3 },
  { id: uid('push', 4), name: 'Lateral Raise', workoutType: 'push', sets: 3, repsMin: 12, repsMax: 15, defaultWeight: 7.5, order: 4 },
  { id: uid('push', 5), name: 'Tricep Pushdown', workoutType: 'push', sets: 3, repsMin: 10, repsMax: 12, defaultWeight: 20, order: 5 },
  { id: uid('push', 6), name: 'Overhead Tricep Extension', workoutType: 'push', sets: 2, repsMin: 12, repsMax: 15, defaultWeight: 5, order: 6 },

  // Pull Day
  { id: uid('pull', 1), name: 'Deadlift', workoutType: 'pull', sets: 3, repsMin: 5, repsMax: 5, defaultWeight: 0, order: 1 },
  { id: uid('pull', 2), name: 'Lat Pulldown', workoutType: 'pull', sets: 4, repsMin: 8, repsMax: 10, defaultWeight: 0, order: 2 },
  { id: uid('pull', 3), name: 'Seated Cable Row', workoutType: 'pull', sets: 3, repsMin: 8, repsMax: 10, defaultWeight: 0, order: 3 },
  { id: uid('pull', 4), name: 'Face Pull', workoutType: 'pull', sets: 3, repsMin: 12, repsMax: 15, defaultWeight: 0, order: 4 },
  { id: uid('pull', 5), name: 'Barbell Curl', workoutType: 'pull', sets: 3, repsMin: 10, repsMax: 12, defaultWeight: 0, order: 5 },
  { id: uid('pull', 6), name: 'Hammer Curl', workoutType: 'pull', sets: 3, repsMin: 10, repsMax: 12, defaultWeight: 0, order: 6 },

  // Legs Day
  { id: uid('legs', 1), name: 'Barbell Squat', workoutType: 'legs', sets: 4, repsMin: 6, repsMax: 8, defaultWeight: 0, order: 1 },
  { id: uid('legs', 2), name: 'Romanian Deadlift', workoutType: 'legs', sets: 3, repsMin: 8, repsMax: 10, defaultWeight: 0, order: 2 },
  { id: uid('legs', 3), name: 'Leg Press', workoutType: 'legs', sets: 3, repsMin: 10, repsMax: 12, defaultWeight: 0, order: 3 },
  { id: uid('legs', 4), name: 'Leg Curl', workoutType: 'legs', sets: 3, repsMin: 10, repsMax: 12, defaultWeight: 0, order: 4 },
  { id: uid('legs', 5), name: 'Walking Lunges', workoutType: 'legs', sets: 2, repsMin: 12, repsMax: 12, defaultWeight: 0, order: 5 },
  { id: uid('legs', 6), name: 'Standing Calf Raise', workoutType: 'legs', sets: 4, repsMin: 15, repsMax: 20, defaultWeight: 0, order: 6 },
];
