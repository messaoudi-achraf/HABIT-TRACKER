import { DayData } from '../types';

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getMonthName(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short' });
}

export function getDayName(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getCalendarDays(weeksToShow: number = 8): DayData[] {
  const days: DayData[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const totalDays = weeksToShow * 7;
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - totalDays + 1);

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    days.push({
      date: formatDate(date),
      dayOfWeek: getDayName(date),
      dayOfMonth: date.getDate(),
      isToday: formatDate(date) === formatDate(today),
      isCurrentMonth: date.getMonth() === today.getMonth(),
    });
  }

  return days;
}

export function getWeekNumber(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date.getTime() - start.getTime();
  const oneWeek = 604800000;
  return Math.ceil((diff + start.getDay() * 86400000) / oneWeek);
}

export function groupDaysByWeek(days: DayData[]): DayData[][] {
  const weeks: DayData[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

export function groupDaysByMonth(days: DayData[]): { month: string; days: DayData[] }[] {
  const months: Map<string, DayData[]> = new Map();
  
  days.forEach((day) => {
    const date = new Date(day.date);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    //const monthName = getMonthName(date);
    
    if (!months.has(monthKey)) {
      months.set(monthKey, []);
    }
    months.get(monthKey)!.push(day);
  });

  return Array.from(months.entries()).map(([_, days]) => ({
    month: getMonthName(new Date(days[0].date)),
    days,
  }));
}
