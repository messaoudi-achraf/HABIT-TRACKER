import { useState, useEffect, useCallback } from 'react';
import { habitsApi, completionsApi, HabitDTO} from './api';
import { Habit, HabitStats, WeeklyStats } from './types';

const USE_API = true; // Toggle to false to use localStorage only

const HABITS_KEY = 'habit-tracker-habits';
const COMPLETIONS_KEY = 'habit-tracker-completions';

const defaultHabits: Habit[] = [
  { id: '1', name: 'Wake up by 7:00 AM', icon: 'sun', createdAt: new Date().toISOString() },
  { id: '2', name: 'Gym Session', icon: 'dumbbell', createdAt: new Date().toISOString() },
  { id: '3', name: 'Read 30 minutes', icon: 'book-open', createdAt: new Date().toISOString() },
  { id: '4', name: 'Meditate 10 min', icon: 'brain', createdAt: new Date().toISOString() },
  { id: '5', name: 'Learn Code', icon: 'code', createdAt: new Date().toISOString() },
  { id: '6', name: 'No Social Media', icon: 'ban', createdAt: new Date().toISOString() },
  { id: '7', name: 'Night Routine', icon: 'moon', createdAt: new Date().toISOString() },
];

// Convert API DTO to local Habit type
function dtoToHabit(dto: HabitDTO): Habit {
  return {
    id: dto.id.toString(),
    name: dto.name,
    icon: dto.icon,
    createdAt: dto.createdAt,
  };
}

// Get date range for fetching completions
function getDateRange(days: number = 90): { startDate: string; endDate: string } {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
  };
}

export function useHabitStore() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completionsMap, setCompletionsMap] = useState<Map<string, boolean>>(new Map());
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load data on mount
  useEffect(() => {
    async function loadData() {
      if (USE_API) {
        try {
          // Fetch habits
          const habitsData = await habitsApi.getAll();
          setHabits(habitsData.map(dtoToHabit));

          // Fetch completions for last 90 days
          const { startDate, endDate } = getDateRange(90);
          const completionsData = await completionsApi.getByDateRange(startDate, endDate);
          
          const map = new Map<string, boolean>();
          completionsData.forEach((c) => {
            map.set(`${c.habitId}-${c.date}`, c.completed);
          });
          setCompletionsMap(map);
          
          setIsLoaded(true);
        } catch (err) {
          console.error('Failed to load from API, falling back to localStorage:', err);
          setError('Failed to connect to server. Using local storage.');
          loadFromLocalStorage();
        }
      } else {
        loadFromLocalStorage();
      }
    }

    function loadFromLocalStorage() {
      const storedHabits = localStorage.getItem(HABITS_KEY);
      const storedCompletions = localStorage.getItem(COMPLETIONS_KEY);

      if (storedHabits) {
        setHabits(JSON.parse(storedHabits));
      } else {
        setHabits(defaultHabits);
        localStorage.setItem(HABITS_KEY, JSON.stringify(defaultHabits));
      }

      if (storedCompletions) {
        const completions = JSON.parse(storedCompletions);
        const map = new Map<string, boolean>();
        completions.forEach((c: { habitId: string; date: string; completed: boolean }) => {
          map.set(`${c.habitId}-${c.date}`, c.completed);
        });
        setCompletionsMap(map);
      }

      setIsLoaded(true);
    }

    loadData();
  }, []);

  // Save to localStorage as backup
  useEffect(() => {
    if (isLoaded && habits.length > 0) {
      localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    }
  }, [habits, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      const completionsArray = Array.from(completionsMap.entries()).map(([key, completed]) => {
        const [habitId, date] = key.split('-');
        return { habitId, date, completed };
      });
      localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completionsArray));
    }
  }, [completionsMap, isLoaded]);

  const addHabit = useCallback(async (name: string, icon: string) => {
    if (USE_API) {
      try {
        const newHabit = await habitsApi.create(name, icon);
        setHabits((prev) => [...prev, dtoToHabit(newHabit)]);
      } catch (err) {
        console.error('Failed to create habit:', err);
        // Fallback to local
        const newHabit: Habit = {
          id: Date.now().toString(),
          name,
          icon,
          createdAt: new Date().toISOString(),
        };
        setHabits((prev) => [...prev, newHabit]);
      }
    } else {
      const newHabit: Habit = {
        id: Date.now().toString(),
        name,
        icon,
        createdAt: new Date().toISOString(),
      };
      setHabits((prev) => [...prev, newHabit]);
    }
  }, []);

  const updateHabit = useCallback(async (id: string, name: string, icon: string) => {
    if (USE_API) {
      try {
        await habitsApi.update(parseInt(id), name, icon);
      } catch (err) {
        console.error('Failed to update habit:', err);
      }
    }
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, name, icon } : h))
    );
  }, []);

  const deleteHabit = useCallback(async (id: string) => {
    if (USE_API) {
      try {
        await habitsApi.delete(parseInt(id));
      } catch (err) {
        console.error('Failed to delete habit:', err);
      }
    }
    setHabits((prev) => prev.filter((h) => h.id !== id));
    setCompletionsMap((prev) => {
      const newMap = new Map(prev);
      for (const key of newMap.keys()) {
        if (key.startsWith(`${id}-`)) {
          newMap.delete(key);
        }
      }
      return newMap;
    });
  }, []);

  const reorderHabits = useCallback(async (newHabits: Habit[]) => {
    if (USE_API) {
      try {
        await habitsApi.reorder(newHabits.map((h) => parseInt(h.id)));
      } catch (err) {
        console.error('Failed to reorder habits:', err);
      }
    }
    setHabits(newHabits);
  }, []);

  const toggleCompletion = useCallback(async (habitId: string, date: string) => {
    const key = `${habitId}-${date}`;
    const wasCompleted = completionsMap.get(key) || false;

    // Optimistic update
    setCompletionsMap((prev) => {
      const newMap = new Map(prev);
      if (wasCompleted) {
        newMap.delete(key);
      } else {
        newMap.set(key, true);
      }
      return newMap;
    });

    if (USE_API) {
      try {
        await completionsApi.toggle(parseInt(habitId), date);
      } catch (err) {
        console.error('Failed to toggle completion:', err);
        // Revert on failure
        setCompletionsMap((prev) => {
          const newMap = new Map(prev);
          if (wasCompleted) {
            newMap.set(key, true);
          } else {
            newMap.delete(key);
          }
          return newMap;
        });
      }
    }
  }, [completionsMap]);

  const isCompleted = useCallback(
    (habitId: string, date: string): boolean => {
      return completionsMap.get(`${habitId}-${date}`) || false;
    },
    [completionsMap]
  );

  const getHabitStats = useCallback(
    (days: number = 30): HabitStats[] => {
      const today = new Date();
      const stats: HabitStats[] = [];

      habits.forEach((habit) => {
        let completed = 0;
        let currentStreak = 0;
        let streakBroken = false;

        for (let i = 0; i < days; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];

          const wasCompleted = isCompleted(habit.id, dateStr);

          if (wasCompleted) {
            completed++;
            if (!streakBroken) {
              currentStreak++;
            }
          } else if (i > 0) {
            streakBroken = true;
          }
        }

        stats.push({
          habitId: habit.id,
          name: habit.name,
          icon: habit.icon,
          completionRate: Math.round((completed / days) * 100),
          streak: currentStreak,
          totalCompleted: completed,
        });
      });

      return stats.sort((a, b) => b.completionRate - a.completionRate);
    },
    [habits, isCompleted]
  );

  const getWeeklyStats = useCallback(
    (weeks: number = 12): WeeklyStats[] => {
      const stats: WeeklyStats[] = [];
      const today = new Date();

      for (let w = weeks - 1; w >= 0; w--) {
        const weekStart = new Date(today);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay() - w * 7);

        let totalPossible = 0;
        let totalCompleted = 0;

        for (let d = 0; d < 7; d++) {
          const date = new Date(weekStart);
          date.setDate(date.getDate() + d);
          const dateStr = date.toISOString().split('T')[0];

          habits.forEach((habit) => {
            totalPossible++;
            if (isCompleted(habit.id, dateStr)) {
              totalCompleted++;
            }
          });
        }

        const weekLabel = `${weekStart.getMonth() + 1}/${weekStart.getDate()}`;
        stats.push({
          week: weekLabel,
          completionRate:
            totalPossible > 0
              ? Math.round((totalCompleted / totalPossible) * 100)
              : 0,
        });
      }

      return stats;
    },
    [habits, isCompleted]
  );

  const getTodayProgress = useCallback((): { completed: number; total: number } => {
    const today = new Date().toISOString().split('T')[0];
    const completed = habits.filter((h) => isCompleted(h.id, today)).length;
    return { completed, total: habits.length };
  }, [habits, isCompleted]);

  return {
    habits,
    isLoaded,
    error,
    addHabit,
    updateHabit,
    deleteHabit,
    reorderHabits,
    toggleCompletion,
    isCompleted,
    getHabitStats,
    getWeeklyStats,
    getTodayProgress,
  };
}
