import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { StatsPanel } from './components/StatsPanel';
import { WeeklyChart } from './components/WeeklyChart';
import { HabitGrid } from './components/HabitGrid';
import { HabitModal } from './components/HabitModal';
import { useHabitStore } from './useHabitStore';
import { Habit } from './types';

function App() {
  const {
    habits,
    isLoaded,
    addHabit,
    updateHabit,
    deleteHabit,
    reorderHabits,
    toggleCompletion,
    isCompleted,
    getHabitStats,
    getWeeklyStats,
    getTodayProgress,
  } = useHabitStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAddHabit = useCallback(() => {
    setEditingHabit(null);
    setIsModalOpen(true);
  }, []);

  const handleEditHabit = useCallback((habit: Habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  }, []);

  const handleSaveHabit = useCallback(
    (name: string, icon: string) => {
      if (editingHabit) {
        updateHabit(editingHabit.id, name, icon);
      } else {
        addHabit(name, icon);
      }
    },
    [editingHabit, updateHabit, addHabit]
  );

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const stats = getHabitStats();
  const weeklyStats = getWeeklyStats();
  const todayProgress = getTodayProgress();

  return (
    <div className="min-h-screen bg-surface" key={refreshKey}>
      <div className="max-w-7xl mx-auto pb-12">
        <Header onAddHabit={handleAddHabit} onRefresh={handleRefresh} />

        <main className="px-4 md:px-8 py-6 space-y-6">
          {/* Stats Row */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <StatsPanel stats={stats} todayProgress={todayProgress} />
          </div>

          {/* Chart */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <WeeklyChart data={weeklyStats} />
          </div>

          {/* Habit Grid */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <HabitGrid
              habits={habits}
              isCompleted={isCompleted}
              onToggle={toggleCompletion}
              onEditHabit={handleEditHabit}
              onDeleteHabit={deleteHabit}
              onReorderHabits={reorderHabits}
            />
          </div>
        </main>
      </div>

      {/* Modal */}
      <HabitModal
        isOpen={isModalOpen}
        habit={editingHabit}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveHabit}
      />
    </div>
  );
}

export default App;
