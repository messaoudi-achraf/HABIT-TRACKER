import { TrendingUp, Flame, Trophy } from 'lucide-react';
import { HabitStats } from '../types';
import { Icon } from './Icon';

interface StatsPanelProps {
  stats: HabitStats[];
  todayProgress: { completed: number; total: number };
}

export function StatsPanel({ stats, todayProgress }: StatsPanelProps) {
  const topPerformers = stats.slice(0, 5);
  const overallRate = stats.length > 0 
    ? Math.round(stats.reduce((acc, s) => acc + s.completionRate, 0) / stats.length)
    : 0;
  const bestStreak = stats.reduce((max, s) => Math.max(max, s.streak), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Today's Progress */}
      <div className="bg-surface-elevated rounded-2xl p-5 border border-surface-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-accent-muted uppercase tracking-wider">
            Today
          </h3>
          <div className="p-2 rounded-lg bg-surface-hover">
            <Trophy className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold text-white tabular-nums">
            {todayProgress.completed}
          </span>
          <span className="text-xl text-accent-dim mb-1">
            / {todayProgress.total}
          </span>
        </div>
        <div className="mt-3 h-1.5 bg-surface-hover rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ 
              width: `${todayProgress.total > 0 ? (todayProgress.completed / todayProgress.total) * 100 : 0}%` 
            }}
          />
        </div>
        <p className="text-xs text-accent-muted mt-2">
          {todayProgress.total > 0 
            ? `${Math.round((todayProgress.completed / todayProgress.total) * 100)}% completed today`
            : 'No habits tracked yet'
          }
        </p>
      </div>

      {/* Overall Stats */}
      <div className="bg-surface-elevated rounded-2xl p-5 border border-surface-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-accent-muted uppercase tracking-wider">
            30-Day Average
          </h3>
          <div className="p-2 rounded-lg bg-surface-hover">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="flex items-end gap-1">
          <span className="text-4xl font-bold text-white tabular-nums">
            {overallRate}
          </span>
          <span className="text-xl text-accent-dim mb-1">%</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-accent-muted" />
            <span className="text-sm text-accent-muted">
              Best streak: <span className="text-white font-medium">{bestStreak} days</span>
            </span>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-surface-elevated rounded-2xl p-5 border border-surface-border">
        <h3 className="text-sm font-medium text-accent-muted uppercase tracking-wider mb-4">
          Top Performance
        </h3>
        <div className="space-y-2.5">
          {topPerformers.map((stat, index) => (
            <div key={stat.habitId} className="flex items-center gap-3">
              <span className="text-xs text-accent-dim w-4 font-medium">
                {index + 1}.
              </span>
              <div className="p-1.5 rounded-md bg-surface-hover">
                <Icon name={stat.icon} className="w-3.5 h-3.5 text-accent-muted" />
              </div>
              <span className="text-sm text-white flex-1 truncate">
                {stat.name}
              </span>
              <span className="text-sm font-medium text-white tabular-nums">
                {stat.completionRate}%
              </span>
            </div>
          ))}
          {topPerformers.length === 0 && (
            <p className="text-sm text-accent-dim">No data yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
