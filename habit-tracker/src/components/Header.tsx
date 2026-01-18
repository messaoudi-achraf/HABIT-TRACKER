import { Plus, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onAddHabit: () => void;
  onRefresh: () => void;
}

export function Header({ onAddHabit, onRefresh }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6 px-4 md:px-8 border-b border-surface-border">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
          <svg 
            className="w-5 h-5 text-black" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M4 12l5 5 11-11" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Habit Tracker
          </h1>
          <p className="text-xs text-accent-muted tracking-wide">
            Build better habits, day by day
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="p-2.5 rounded-xl bg-surface-elevated hover:bg-surface-hover border border-surface-border transition-all active:scale-95"
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4 text-accent-muted" />
        </button>
        <button
          onClick={onAddHabit}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black font-medium text-sm hover:bg-gray-100 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Habit</span>
        </button>
      </div>
    </header>
  );
}
