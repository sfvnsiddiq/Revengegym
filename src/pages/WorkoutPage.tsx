import { useCallback, useMemo, useState } from 'react';
import { getTodaySchedule } from '../data/schedule';
import { useAppData } from '../context/AppContext';
import { exerciseService } from '../services/exerciseService';
import { workoutService } from '../services/workoutService';
import type { SetEntry, WorkoutType } from '../types';
import { ExerciseCard } from '../components/ExerciseCard';
import { PRCelebration } from '../components/PRCelebration';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';

export function WorkoutPage() {
  const { refresh } = useAppData();
  const today = getTodaySchedule();
  const [workoutType, setWorkoutType] = useState<WorkoutType>(
    today.workoutType === 'rest' ? 'push' : today.workoutType
  );
  const [setData, setSetData] = useState<Record<string, SetEntry[]>>({});
  const [newRecords, setNewRecords] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const exercises = useMemo(
    () => exerciseService.getByWorkoutType(workoutType),
    [workoutType]
  );

  const initSets = useCallback(
    (exerciseId: string, numSets: number, defaultWeight: number): SetEntry[] => {
      if (setData[exerciseId]) return setData[exerciseId];
      return Array.from({ length: numSets }, (_, i) => ({
        setNumber: i + 1,
        weight: defaultWeight,
        reps: 0,
      }));
    },
    [setData]
  );

  const handleSetsChange = (exerciseId: string, sets: SetEntry[]) => {
    setSetData((prev) => ({ ...prev, [exerciseId]: sets }));
  };

  const handleComplete = () => {
    const logs = exercises.map((ex) => {
      const sets = setData[ex.id] ?? initSets(ex.id, ex.sets, ex.defaultWeight);
      const previousWeight = workoutService.getLastWeightForExercise(ex.id) || ex.defaultWeight;
      return workoutService.buildExerciseLog(ex.id, ex.name, sets, previousWeight);
    });

    const { newRecords: records } = workoutService.completeWorkout(workoutType, logs);
    setNewRecords(records);
    setCompleted(true);
    refresh();
  };

  const totalVolume = useMemo(() => {
    return exercises.reduce((sum, ex) => {
      const sets = setData[ex.id] ?? [];
      return sum + sets.reduce((s, set) => s + set.weight * set.reps, 0);
    }, 0);
  }, [exercises, setData]);

  if (completed && newRecords.length === 0) {
    return (
      <div className="px-4 pt-6 pb-4 max-w-lg mx-auto text-center space-y-6">
        <div className="text-6xl">💪</div>
        <h2 className="text-2xl font-bold text-white">Workout Complete!</h2>
        <p className="text-revenge-gray">
          Total Volume: <span className="text-white font-semibold">{totalVolume.toLocaleString()} kg</span>
        </p>
        <Button fullWidth size="lg" onClick={() => { setCompleted(false); setSetData({}); }}>
          Done
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-4">
      {newRecords.length > 0 && (
        <PRCelebration records={newRecords} onDismiss={() => { setNewRecords([]); setCompleted(true); }} />
      )}

      <header>
        <h1 className="text-2xl font-bold text-white">Active Workout</h1>
        <p className="text-revenge-gray text-sm mt-1">Track every rep. Beat your last session.</p>
      </header>

      <div className="flex gap-2">
        {(['push', 'pull', 'legs'] as WorkoutType[]).map((type) => (
          <button
            key={type}
            onClick={() => { setWorkoutType(type); setSetData({}); }}
            className={`
              flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all
              ${workoutType === type
                ? 'bg-revenge-red text-white'
                : 'glass text-revenge-gray hover:text-white'}
            `}
          >
            {type}
          </button>
        ))}
      </div>

      <GlassCard>
        <div className="flex justify-between items-center">
          <span className="text-sm text-revenge-gray">Session Volume</span>
          <span className="text-lg font-bold text-revenge-red">{totalVolume.toLocaleString()} kg</span>
        </div>
      </GlassCard>

      <div className="space-y-4">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            sets={setData[exercise.id] ?? initSets(exercise.id, exercise.sets, exercise.defaultWeight)}
            onSetsChange={(sets) => handleSetsChange(exercise.id, sets)}
          />
        ))}
      </div>

      {exercises.length > 0 && (
        <Button fullWidth size="lg" onClick={handleComplete} className="mt-4 mb-4">
          Complete Workout
        </Button>
      )}
    </div>
  );
}
