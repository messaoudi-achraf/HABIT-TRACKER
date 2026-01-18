export interface Habit {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  createdAt: string;
}

export interface HabitCompletion {
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
}

export interface HabitStats {
  habitId: string;
  name: string;
  icon: string;
  completionRate: number;
  streak: number;
  totalCompleted: number;
}

export interface DayData {
  date: string;
  dayOfWeek: string;
  dayOfMonth: number;
  isToday: boolean;
  isCurrentMonth: boolean;
}

export interface WeeklyStats {
  week: string;
  completionRate: number;
}

export const AVAILABLE_ICONS = [
  'sun',
  'dumbbell', 
  'book-open',
  'brain',
  'code',
  'smartphone',
  'moon',
  'droplet',
  'apple',
  'bed',
  'pencil',
  'music',
  'heart',
  'target',
  'clock',
  'coffee',
  'leaf',
  'zap',
  'star',
  'check-circle',
  'wallet',
  'ban',
  'wine',
  'footprints',
  'bike',
] as const;

export type IconName = typeof AVAILABLE_ICONS[number];
