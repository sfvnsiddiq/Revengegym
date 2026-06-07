import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTodaySchedule } from '../data/schedule';
import { useAppData } from '../context/AppContext';
import { settingsService } from '../services/settingsService';
import { calculateStreak, getTotalWorkouts, getWeeklyCompletion } from '../utils/streak';
import { getDailyQuote } from '../utils/quotes';
import { GlassCard } from '../components/ui/GlassCard';
import { StatCard } from '../components/ui/StatCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function HomePage() {
  const { workouts, settings, refresh, setBodyWeight } = useAppData();
  const today = getTodaySchedule();
  const streak = calculateStreak(workouts);
  const totalWorkouts = getTotalWorkouts(workouts);
  const weeklyCompletion = getWeeklyCompletion(workouts);

  const quoteData = getDailyQuote(settings.lastQuoteDate, settings.lastQuoteIndex);

  useEffect(() => {
    if (quoteData.date !== settings.lastQuoteDate) {
      settingsService.update({
        lastQuoteDate: quoteData.date,
        lastQuoteIndex: quoteData.index,
      });
      refresh();
    }
  }, [quoteData.date, quoteData.index, settings.lastQuoteDate, refresh]);

  const isRestDay = today.workoutType === 'rest';

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-5">
      <header className="text-center animate-fade-in">
        <h1 className="text-4xl font-black tracking-[0.2em] text-white">
          REVENGE
        </h1>
        <p className="text-revenge-gray text-xs tracking-widest mt-1 uppercase">
          Track Every Rep. Earn Every Pound.
        </p>
      </header>

      <GlassCard accent className="animate-fade-in stagger-1 opacity-0">
        <p className="text-sm text-revenge-gray italic text-center leading-relaxed">
          &ldquo;{quoteData.quote}&rdquo;
        </p>
      </GlassCard>

      <GlassCard className="animate-fade-in stagger-2 opacity-0">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-revenge-gray uppercase tracking-wider">Today&apos;s Workout</p>
            <p className="text-2xl font-bold text-white mt-1">
              {isRestDay ? 'Rest Day' : today.label}
            </p>
            <p className="text-sm text-revenge-gray">{today.dayName}</p>
          </div>
          <div className="text-4xl">{isRestDay ? '😴' : '🔥'}</div>
        </div>
        {!isRestDay && (
          <Link to="/workout" className="block mt-4">
            <Button fullWidth size="lg">Start Workout</Button>
          </Link>
        )}
      </GlassCard>

      <div className="grid grid-cols-2 gap-3 animate-fade-in stagger-3 opacity-0">
        <StatCard label="Streak" value={`${streak} days`} icon="🔥" accent />
        <StatCard label="Total Workouts" value={totalWorkouts} icon="✅" />
        <StatCard label="Weekly Progress" value={`${weeklyCompletion}%`} icon="📈" />
        <StatCard
          label="Body Weight"
          value={settings.bodyWeight ? `${settings.bodyWeight} kg` : '—'}
          icon="⚖️"
        />
      </div>

      <GlassCard className="animate-fade-in stagger-4 opacity-0">
        <Input
          label="Update Body Weight (optional)"
          type="number"
          inputMode="decimal"
          min={0}
          step={0.1}
          suffix="kg"
          placeholder={settings.bodyWeight?.toString() ?? 'Enter weight'}
          onBlur={(e) => {
            const val = parseFloat(e.target.value);
            if (val > 0) setBodyWeight(val);
          }}
        />
      </GlassCard>

      <div className="animate-fade-in stagger-5 opacity-0">
        <p className="text-xs text-revenge-gray uppercase tracking-wider mb-2 px-1">
          Weekly Schedule
        </p>
        <div className="grid grid-cols-7 gap-1">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
            const schedule = [
              { type: 'push', label: 'P' },
              { type: 'pull', label: 'Pu' },
              { type: 'legs', label: 'L' },
              { type: 'push', label: 'P' },
              { type: 'pull', label: 'Pu' },
              { type: 'legs', label: 'L' },
              { type: 'rest', label: 'R' },
            ][i];
            const isToday = new Date().getDay() === (i === 6 ? 0 : i + 1);
            return (
              <div
                key={i}
                className={`
                  text-center rounded-lg py-2 text-xs
                  ${isToday ? 'glass-red text-revenge-red font-bold' : 'bg-white/5 text-revenge-gray'}
                `}
              >
                <div className="font-medium">{day}</div>
                <div className="mt-0.5">{schedule.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
