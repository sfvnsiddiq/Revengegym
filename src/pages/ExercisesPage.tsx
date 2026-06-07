import { useState } from 'react';
import { useAppData } from '../context/AppContext';
import { exerciseService } from '../services/exerciseService';
import type { Exercise, WorkoutType } from '../types';
import { formatSetsReps } from '../utils/calculations';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';

const WORKOUT_TYPES: WorkoutType[] = ['push', 'pull', 'legs'];

export function ExercisesPage() {
  const { exercises, refresh } = useAppData();
  const [filter, setFilter] = useState<WorkoutType | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Exercise | null>(null);
  const [form, setForm] = useState({
    name: '',
    workoutType: 'push' as WorkoutType,
    sets: 3,
    repsMin: 8,
    repsMax: 10,
    defaultWeight: 0,
  });

  const filtered = filter === 'all'
    ? exercises
    : exercises.filter((e) => e.workoutType === filter);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', workoutType: 'push', sets: 3, repsMin: 8, repsMax: 10, defaultWeight: 0 });
    setModalOpen(true);
  };

  const openEdit = (exercise: Exercise) => {
    setEditing(exercise);
    setForm({
      name: exercise.name,
      workoutType: exercise.workoutType,
      sets: exercise.sets,
      repsMin: exercise.repsMin,
      repsMax: exercise.repsMax,
      defaultWeight: exercise.defaultWeight,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;

    if (editing) {
      exerciseService.update(editing.id, {
        ...form,
        order: editing.order,
      });
    } else {
      const maxOrder = exercises
        .filter((e) => e.workoutType === form.workoutType)
        .reduce((max, e) => Math.max(max, e.order), 0);
      exerciseService.add({ ...form, order: maxOrder + 1 });
    }

    setModalOpen(false);
    refresh();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this exercise?')) {
      exerciseService.delete(id);
      refresh();
    }
  };

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-4">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-white">Exercises</h1>
          <p className="text-revenge-gray text-sm mt-1">Manage your workout database</p>
        </div>
        <Button size="sm" onClick={openAdd}>+ Add</Button>
      </header>

      <div className="flex gap-2 flex-wrap">
        {(['all', ...WORKOUT_TYPES] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`
              px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all
              ${filter === type
                ? 'bg-revenge-red text-white'
                : 'glass text-revenge-gray hover:text-white'}
            `}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((exercise) => (
          <GlassCard key={exercise.id}>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase text-revenge-red">
                  {exercise.workoutType}
                </span>
                <h3 className="text-base font-semibold text-white mt-0.5">{exercise.name}</h3>
                <p className="text-sm text-revenge-gray mt-1">
                  {formatSetsReps(exercise.sets, exercise.repsMin, exercise.repsMax)}
                </p>
                <p className="text-xs text-revenge-gray mt-0.5">
                  Default: {exercise.defaultWeight} kg
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openEdit(exercise)}
                  className="text-revenge-gray hover:text-white text-sm p-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(exercise.id)}
                  className="text-red-500 hover:text-red-400 text-sm p-1"
                >
                  Delete
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Exercise' : 'Add Exercise'}
      >
        <div className="space-y-4">
          <Input
            label="Exercise Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Barbell Bench Press"
          />

          <div>
            <label className="text-xs text-revenge-gray uppercase tracking-wider font-medium">
              Workout Type
            </label>
            <div className="flex gap-2 mt-1">
              {WORKOUT_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setForm({ ...form, workoutType: type })}
                  className={`
                    flex-1 py-2 rounded-lg text-sm capitalize transition-all
                    ${form.workoutType === type
                      ? 'bg-revenge-red text-white'
                      : 'bg-black/50 text-revenge-gray border border-revenge-border'}
                  `}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Input
              label="Sets"
              type="number"
              min={1}
              value={form.sets}
              onChange={(e) => setForm({ ...form, sets: parseInt(e.target.value) || 1 })}
            />
            <Input
              label="Reps Min"
              type="number"
              min={1}
              value={form.repsMin}
              onChange={(e) => setForm({ ...form, repsMin: parseInt(e.target.value) || 1 })}
            />
            <Input
              label="Reps Max"
              type="number"
              min={1}
              value={form.repsMax}
              onChange={(e) => setForm({ ...form, repsMax: parseInt(e.target.value) || 1 })}
            />
          </div>

          <Input
            label="Default Weight"
            type="number"
            min={0}
            step={0.5}
            suffix="kg"
            value={form.defaultWeight}
            onChange={(e) => setForm({ ...form, defaultWeight: parseFloat(e.target.value) || 0 })}
          />

          <Button fullWidth onClick={handleSave}>
            {editing ? 'Save Changes' : 'Add Exercise'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
