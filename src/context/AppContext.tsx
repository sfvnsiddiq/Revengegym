import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AppSettings, Exercise, PersonalRecord, WorkoutSession } from '../types';
import { exerciseService } from '../services/exerciseService';
import { recordService } from '../services/recordService';
import { settingsService } from '../services/settingsService';
import { workoutService } from '../services/workoutService';

interface AppContextValue {
  workouts: WorkoutSession[];
  exercises: Exercise[];
  records: PersonalRecord[];
  settings: AppSettings;
  refresh: () => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  setBodyWeight: (weight: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<WorkoutSession[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [records, setRecords] = useState<PersonalRecord[]>([]);
  const [settings, setSettings] = useState<AppSettings>(settingsService.get());

  const refresh = useCallback(() => {
    setWorkouts(workoutService.getHistory());
    setExercises(exerciseService.getAll());
    setRecords(recordService.getAll());
    setSettings(settingsService.get());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const updateSettings = (updates: Partial<AppSettings>) => {
    settingsService.update(updates);
    refresh();
  };

  const setBodyWeight = (weight: number) => {
    settingsService.setBodyWeight(weight);
    refresh();
  };

  return (
    <AppContext.Provider
      value={{ workouts, exercises, records, settings, refresh, updateSettings, setBodyWeight }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppData(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppData must be used within AppProvider');
  return ctx;
}
