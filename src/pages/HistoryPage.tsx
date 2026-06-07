import { useMemo, useState } from 'react';
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { useAppData } from '../context/AppContext';
import type { WorkoutType } from '../types';
import { formatDate } from '../utils/dates';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';

export function HistoryPage() {
  const { workouts } = useAppData();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<WorkoutType | 'all'>('all');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = [...workouts];

    if (filterType !== 'all') {
      result = result.filter((w) => w.workoutType === filterType);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (w) =>
          w.workoutType.includes(q) ||
          w.exercises.some((e) => e.exerciseName.toLowerCase().includes(q))
      );
    }

    if (selectedDate) {
      result = result.filter((w) => w.date.startsWith(selectedDate));
    }

    return result;
  }, [workouts, filterType, search, selectedDate]);

  const calendarDays = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    return eachDayOfInterval({ start, end });
  }, []);

  const workoutDates = useMemo(
    () => new Set(workouts.map((w) => format(parseISO(w.date), 'yyyy-MM-dd'))),
    [workouts]
  );

  const firstDayOffset = (calendarDays[0]?.getDay() + 6) % 7;

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-white">History</h1>
        <p className="text-revenge-gray text-sm mt-1">Your complete workout log</p>
      </header>

      <Input
        placeholder="Search exercises or workouts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 flex-wrap">
        {(['all', 'push', 'pull', 'legs'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`
              px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all
              ${filterType === type
                ? 'bg-revenge-red text-white'
                : 'glass text-revenge-gray hover:text-white'}
            `}
          >
            {type}
          </button>
        ))}
      </div>

      <GlassCard>
        <p className="text-xs text-revenge-gray uppercase tracking-wider mb-3">
          {format(new Date(), 'MMMM yyyy')}
        </p>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-revenge-gray mb-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOffset }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {calendarDays.map((day) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const hasWorkout = workoutDates.has(dateStr);
            const isSelected = selectedDate === dateStr;
            const isToday = isSameDay(day, new Date());

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                className={`
                  aspect-square rounded-lg text-xs flex items-center justify-center transition-all
                  ${hasWorkout ? 'bg-revenge-red/30 text-white font-bold' : 'text-revenge-gray'}
                  ${isSelected ? 'ring-2 ring-revenge-red' : ''}
                  ${isToday ? 'border border-revenge-red/50' : ''}
                `}
              >
                {format(day, 'd')}
              </button>
            );
          })}
        </div>
      </GlassCard>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <GlassCard className="text-center py-8">
            <p className="text-revenge-gray">No workouts found</p>
          </GlassCard>
        ) : (
          filtered.map((workout) => (
            <GlassCard key={workout.id}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs font-bold uppercase text-revenge-red">
                    {workout.workoutType}
                  </span>
                  <p className="text-sm text-white font-medium mt-0.5">
                    {formatDate(workout.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-revenge-gray">Volume</p>
                  <p className="text-sm font-bold text-white">
                    {workout.totalVolume.toLocaleString()} kg
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {workout.exercises.map((ex, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center text-sm bg-black/30 rounded-lg px-3 py-2"
                  >
                    <span className="text-white">{ex.exerciseName}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-revenge-gray">{ex.maxWeight} kg</span>
                      {ex.isPersonalRecord && <span className="text-revenge-red text-xs">PR</span>}
                      {ex.progressStatus === 'improved' && (
                        <span className="text-revenge-green text-xs">+{ex.progressDifference}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
}
