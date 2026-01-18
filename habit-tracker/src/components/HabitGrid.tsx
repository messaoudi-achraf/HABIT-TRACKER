import { useState, useMemo } from 'react';
import { MoreVertical, GripVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { Habit } from '../types';
import { Icon } from './Icon';
import { getCalendarDays, groupDaysByMonth } from '../utils/dateUtils';

interface HabitGridProps {
  habits: Habit[];
  isCompleted: (habitId: string, date: string) => boolean;
  onToggle: (habitId: string, date: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteHabit: (habitId: string) => void;
  onReorderHabits: (habits: Habit[]) => void;
}

export function HabitGrid({
  habits,
  isCompleted,
  onToggle,
  onEditHabit,
  onDeleteHabit,
  onReorderHabits,
}: HabitGridProps) {
  const [weeksToShow, setWeeksToShow] = useState(8);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [draggedHabit, setDraggedHabit] = useState<Habit | null>(null);

  const days = useMemo(() => getCalendarDays(weeksToShow), [weeksToShow]);
  const monthGroups = useMemo(() => groupDaysByMonth(days), [days]);

  const handlePrev = () => setWeeksToShow((w) => Math.min(w + 4, 24));
  const handleNext = () => setWeeksToShow((w) => Math.max(w - 4, 4));

  

  return (
    <div className="bg-surface-elevated rounded-2xl border border-surface-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-surface-border">
        <h3 className="text-sm font-medium text-accent-muted uppercase tracking-wider">
          Habit Grid
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
            title="Show more weeks"
          >
            <ChevronLeft className="w-4 h-4 text-accent-muted" />
          </button>
          <span className="text-xs text-accent-dim min-w-[80px] text-center">
            {weeksToShow} weeks
          </span>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
            title="Show fewer weeks"
          >
            <ChevronRight className="w-4 h-4 text-accent-muted" />
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="overflow-x-auto">
        <div className="min-w-fit">
          {/* Month Headers */}
          <div className="flex border-b border-surface-border">
            <div className="w-56 shrink-0" />
            {monthGroups.map((group, i) => (
              <div
                key={i}
                className="text-xs font-medium text-accent-muted uppercase tracking-wider py-2 px-1 text-center border-l border-surface-border first:border-l-0"
                style={{ width: `${group.days.length * 28}px` }}
              >
                {group.month}
              </div>
            ))}
          </div>

          {/* Day Headers */}
          <div className="flex border-b border-surface-border">
            <div className="w-56 shrink-0 px-4 py-2">
              <span className="text-xs text-accent-dim">Habit</span>
            </div>
            <div className="flex">
              {days.map((day) => (
                <div
                  key={day.date}
                  className={`w-7 h-8 flex flex-col items-center justify-center text-center ${
                    day.isToday 
                      ? 'bg-white/5' 
                      : ''
                  }`}
                >
                  <span className={`text-[10px] leading-none ${
                    day.isToday ? 'text-white font-medium' : 'text-accent-dim'
                  }`}>
                    {day.dayOfWeek.charAt(0)}
                  </span>
                  <span className={`text-[10px] leading-none mt-0.5 ${
                    day.isToday ? 'text-white font-medium' : 'text-accent-muted'
                  }`}>
                    {day.dayOfMonth}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Habit Rows */}
          {habits.map((habit) => (
            <div
  key={habit.id}
  draggable
  onDragStart={() => setDraggedHabit(habit)}
  onDragEnd={() => setDraggedHabit(null)}
  onDragOver={(e) => e.preventDefault()}
  onDrop={() => {
    if (draggedHabit && draggedHabit.id !== habit.id) {
      const newHabits = [...habits];
      const draggedIdx = newHabits.findIndex(h => h.id === draggedHabit.id);
      const targetIdx = newHabits.findIndex(h => h.id === habit.id);
      newHabits.splice(draggedIdx, 1);
      newHabits.splice(targetIdx, 0, draggedHabit);
      onReorderHabits(newHabits);
    }
  }}
  className={`flex items-center border-b border-surface-border last:border-b-0 hover:bg-surface-hover/50 transition-colors group cursor-grab active:cursor-grabbing ${
    draggedHabit?.id === habit.id ? 'opacity-50' : ''
  }`}
>
              {/* Habit Name */}
              <div className="w-56 shrink-0 px-4 py-3 flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-accent-dim group-hover:text-accent-muted transition-colors cursor-grab" />
                <div className="p-2 rounded-lg bg-surface-hover">
                  <Icon name={habit.icon} className="w-4 h-4 text-accent-muted" />
                </div>
                <span className="text-sm text-white truncate flex-1">
                  {habit.name}
                </span>
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen(menuOpen === habit.id ? null : habit.id)}
                    className="p-1.5 rounded-lg hover:bg-surface-border opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <MoreVertical className="w-4 h-4 text-accent-muted" />
                  </button>
                  {menuOpen === habit.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setMenuOpen(null)}
                      />
                      <div className="absolute right-0 bottom-full mb-1 z-20 bg-surface-elevated border border-surface-border rounded-xl shadow-xl py-1 min-w-[120px]">
                        <button
                          onClick={() => {
                            onEditHabit(habit);
                            setMenuOpen(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-white hover:bg-surface-hover transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            onDeleteHabit(habit.id);
                            setMenuOpen(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-surface-hover transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Completion Cells */}
              <div className="flex">
                {days.map((day) => {
                  const completed = isCompleted(habit.id, day.date);
                  return (
                    <button
                      key={day.date}
                      onClick={() => onToggle(habit.id, day.date)}
                      className={`w-7 h-10 flex items-center justify-center transition-all ${
                        day.isToday ? 'bg-white/5' : ''
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md transition-all duration-150 ${
                          completed
                            ? 'bg-white scale-100'
                            : 'bg-surface-hover hover:bg-surface-border scale-90 hover:scale-100'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {habits.length === 0 && (
            <div className="px-4 py-12 text-center">
              <p className="text-accent-muted">No habits yet. Add your first habit to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
