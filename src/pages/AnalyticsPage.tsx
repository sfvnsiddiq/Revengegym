import { useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAppData } from '../context/AppContext';
import { recordService } from '../services/recordService';
import { workoutService } from '../services/workoutService';
import { calculateStreak } from '../utils/streak';
import { getVolumeStats, getWeeklyVolumeByDay } from '../utils/volume';
import { formatDateShort } from '../utils/dates';
import { GlassCard } from '../components/ui/GlassCard';
import { StatCard } from '../components/ui/StatCard';

const CHART_COLORS = {
  grid: 'rgba(255,255,255,0.05)',
  text: '#6b7280',
  red: '#dc2626',
  white: '#ffffff',
};

function ProgressionChart({ title, data }: { title: string; data: { date: string; weight: number }[] }) {
  const chartData = data.map((d) => ({
    date: formatDateShort(d.date),
    weight: d.weight,
  }));

  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-white mb-3">{title}</h3>
      {chartData.length === 0 ? (
        <p className="text-revenge-gray text-sm text-center py-8">No data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis dataKey="date" tick={{ fill: CHART_COLORS.text, fontSize: 10 }} />
            <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 10 }} unit=" kg" />
            <Tooltip
              contentStyle={{
                background: '#141414',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke={CHART_COLORS.red}
              strokeWidth={2}
              dot={{ fill: CHART_COLORS.red, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </GlassCard>
  );
}

export function AnalyticsPage() {
  const { workouts } = useAppData();

  const volumeStats = useMemo(() => getVolumeStats(workouts), [workouts]);
  const weeklyByDay = useMemo(() => getWeeklyVolumeByDay(workouts), [workouts]);
  const streak = useMemo(() => calculateStreak(workouts), [workouts]);
  const strongestLift = useMemo(() => recordService.getStrongestLift(), [workouts]);
  const mostImproved = useMemo(() => workoutService.getMostImprovedExercise(), [workouts]);

  const benchData = useMemo(
    () => workoutService.getExerciseProgression('Barbell Bench Press'),
    [workouts]
  );
  const squatData = useMemo(
    () => workoutService.getExerciseProgression('Barbell Squat'),
    [workouts]
  );
  const deadliftData = useMemo(
    () => workoutService.getExerciseProgression('Deadlift'),
    [workouts]
  );

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-revenge-gray text-sm mt-1">Measure your revenge</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Streak" value={`${streak} days`} icon="🔥" accent />
        <StatCard
          label="Weekly Volume"
          value={`${volumeStats.weekly.toLocaleString()} kg`}
          icon="📊"
        />
        <StatCard
          label="Monthly Volume"
          value={`${volumeStats.monthly.toLocaleString()} kg`}
          icon="📈"
        />
        <StatCard
          label="Strongest Lift"
          value={strongestLift ? `${strongestLift.weight} kg` : '—'}
          icon="🏆"
        />
      </div>

      {mostImproved && (
        <GlassCard accent>
          <p className="text-xs text-revenge-gray uppercase">Most Improved</p>
          <p className="text-lg font-bold text-white mt-1">{mostImproved.exerciseName}</p>
          <p className="text-revenge-green text-sm">+{mostImproved.improvement} kg total</p>
        </GlassCard>
      )}

      <GlassCard>
        <h3 className="text-sm font-semibold text-white mb-3">Weekly Volume</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyByDay}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis dataKey="day" tick={{ fill: CHART_COLORS.text, fontSize: 10 }} />
            <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                background: '#141414',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Bar dataKey="volume" fill={CHART_COLORS.red} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      <ProgressionChart title="Bench Press Progression" data={benchData} />
      <ProgressionChart title="Squat Progression" data={squatData} />
      <ProgressionChart title="Deadlift Progression" data={deadliftData} />
    </div>
  );
}
