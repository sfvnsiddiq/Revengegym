export type WorkoutType = 'push' | 'pull' | 'legs' | 'rest';

export type ProgressStatus = 'improved' | 'maintained' | 'lower' | 'none';

export interface Exercise {
  id: string;
  name: string;
  workoutType: WorkoutType;
  sets: number;
  repsMin: number;
  repsMax: number;
  defaultWeight: number;
  order: number;
}

export interface SetEntry {
  setNumber: number;
  weight: number;
  reps: number;
}

export interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: SetEntry[];
  totalVolume: number;
  averageWeight: number;
  averageReps: number;
  maxWeight: number;
  progressDifference: number;
  progressStatus: ProgressStatus;
  previousWeight: number;
  isPersonalRecord: boolean;
}

export interface WorkoutSession {
  id: string;
  date: string;
  workoutType: WorkoutType;
  exercises: ExerciseLog[];
  totalVolume: number;
  duration?: number;
  completedAt: string;
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  weight: number;
  reps: number;
  volume: number;
  date: string;
  workoutId: string;
}

export interface BodyWeightEntry {
  date: string;
  weight: number;
}

export interface AppSettings {
  bodyWeight: number | null;
  splashShown: boolean;
  lastQuoteDate: string;
  lastQuoteIndex: number;
}

export interface StorageData {
  workoutHistory: WorkoutSession[];
  exerciseHistory: ExerciseLog[];
  personalRecords: PersonalRecord[];
  exercises: Exercise[];
  settings: AppSettings;
  bodyWeightHistory: BodyWeightEntry[];
}

export interface WeeklySchedule {
  day: number;
  dayName: string;
  workoutType: WorkoutType;
  label: string;
}

export interface ProgressComparison {
  previousWeight: number;
  currentWeight: number;
  difference: number;
  status: ProgressStatus;
}

export interface VolumeStats {
  weekly: number;
  monthly: number;
}

export interface AnalyticsSummary {
  streak: number;
  totalWorkouts: number;
  weeklyCompletion: number;
  strongestLift: PersonalRecord | null;
  mostImproved: { exerciseName: string; improvement: number } | null;
}
