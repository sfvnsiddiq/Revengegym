import type { ExerciseLog, SetEntry, WorkoutSession, WorkoutType } from '../types';
import {
  calculateAverageReps,
  calculateAverageWeight,
  calculateProgressDifference,
  calculateTotalVolume,
  getMaxWeight,
  getProgressStatus,
  isPersonalRecord,
} from '../utils/calculations';
import { generateId } from '../utils/dates';
import { recordService } from './recordService';
import { STORAGE_KEYS, storageService } from './storageService';

export const workoutService = {
  getHistory(): WorkoutSession[] {
    return storageService.get<WorkoutSession[]>(STORAGE_KEYS.WORKOUT_HISTORY) ?? [];
  },

  getExerciseHistory(): ExerciseLog[] {
    return storageService.get<ExerciseLog[]>(STORAGE_KEYS.EXERCISE_HISTORY) ?? [];
  },

  getLastWorkoutForExercise(exerciseId: string): { log: ExerciseLog; date: string } | null {
    const sessions = this.getHistory()
      .filter((s) => s.exercises.some((e) => e.exerciseId === exerciseId))
      .sort((a, b) => b.date.localeCompare(a.date));

    if (sessions.length === 0) return null;
    const session = sessions[0];
    const log = session.exercises.find((e) => e.exerciseId === exerciseId)!;
    return { log, date: session.date };
  },

  getLastWeightForExercise(exerciseId: string): number {
    const last = this.getLastWorkoutForExercise(exerciseId);
    return last?.log.maxWeight ?? 0;
  },

  buildExerciseLog(
    exerciseId: string,
    exerciseName: string,
    sets: SetEntry[],
    previousWeight: number
  ): ExerciseLog {
    const maxWeight = getMaxWeight(sets);
    const recordWeight = recordService.getRecordWeight(exerciseId);

    return {
      exerciseId,
      exerciseName,
      sets,
      totalVolume: calculateTotalVolume(sets),
      averageWeight: calculateAverageWeight(sets),
      averageReps: calculateAverageReps(sets),
      maxWeight,
      progressDifference: calculateProgressDifference(previousWeight, maxWeight),
      progressStatus: getProgressStatus(previousWeight, maxWeight),
      previousWeight,
      isPersonalRecord: isPersonalRecord(maxWeight, recordWeight),
    };
  },

  completeWorkout(
    workoutType: WorkoutType,
    exerciseLogs: ExerciseLog[]
  ): { session: WorkoutSession; newRecords: string[] } {
    const date = new Date().toISOString();
    const id = generateId();
    const totalVolume = exerciseLogs.reduce((sum, e) => sum + e.totalVolume, 0);

    const session: WorkoutSession = {
      id,
      date,
      workoutType,
      exercises: exerciseLogs,
      totalVolume,
      completedAt: date,
    };

    const history = this.getHistory();
    storageService.set(STORAGE_KEYS.WORKOUT_HISTORY, [session, ...history]);

    const exerciseHistory = this.getExerciseHistory();
    storageService.set(STORAGE_KEYS.EXERCISE_HISTORY, [...exerciseLogs, ...exerciseHistory]);

    const newRecords: string[] = [];
    for (const log of exerciseLogs) {
      if (log.isPersonalRecord) {
        const record = recordService.updateFromExerciseLog(log, id, date);
        if (record) {
          newRecords.push(`${record.exerciseName}: ${record.weight} kg`);
        }
      }
    }

    return { session, newRecords };
  },

  getWorkoutsByType(type: WorkoutType): WorkoutSession[] {
    return this.getHistory().filter((w) => w.workoutType === type);
  },

  getWorkoutsByDateRange(start: string, end: string): WorkoutSession[] {
    return this.getHistory().filter((w) => w.date >= start && w.date <= end);
  },

  searchExercises(query: string): ExerciseLog[] {
    const q = query.toLowerCase();
    return this.getExerciseHistory().filter((e) =>
      e.exerciseName.toLowerCase().includes(q)
    );
  },

  getExerciseProgression(exerciseName: string): { date: string; weight: number; volume: number }[] {
    return this.getHistory()
      .filter((w) => w.exercises.some((e) => e.exerciseName === exerciseName))
      .map((w) => {
        const ex = w.exercises.find((e) => e.exerciseName === exerciseName)!;
        return { date: w.date, weight: ex.maxWeight, volume: ex.totalVolume };
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  getMostImprovedExercise(): { exerciseName: string; improvement: number } | null {
    const improvements = new Map<string, number>();

    for (const session of this.getHistory()) {
      for (const ex of session.exercises) {
        if (ex.progressStatus === 'improved' && ex.progressDifference > 0) {
          const current = improvements.get(ex.exerciseName) ?? 0;
          improvements.set(ex.exerciseName, current + ex.progressDifference);
        }
      }
    }

    if (improvements.size === 0) return null;

    let best = { exerciseName: '', improvement: 0 };
    for (const [name, improvement] of improvements) {
      if (improvement > best.improvement) {
        best = { exerciseName: name, improvement };
      }
    }
    return best.improvement > 0 ? best : null;
  },

  deleteWorkout(id: string): boolean {
    const history = this.getHistory();
    const filtered = history.filter((w) => w.id !== id);
    if (filtered.length === history.length) return false;
    storageService.set(STORAGE_KEYS.WORKOUT_HISTORY, filtered);
    return true;
  },
};
