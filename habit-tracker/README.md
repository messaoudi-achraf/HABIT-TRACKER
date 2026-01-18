# Habit Tracker

A sleek, Apple-style dark mode habit tracker built with React + TypeScript.

![Habit Tracker Preview](preview.png)

## Features

- **Track daily habits** with a visual calendar grid
- **Statistics dashboard** showing completion rates and streaks
- **Weekly progress chart** showing trends over time
- **Fully editable habits** - add, edit, delete, and reorder
- **Persistent storage** - data saved in localStorage
- **Responsive design** - works on desktop and mobile
- **Dark mode** with minimal black/white/grey palette

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to the project folder
cd habit-tracker

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Usage

### Adding a Habit
Click the **Add Habit** button in the top right corner. Enter a name and select an icon for your habit.

### Tracking Habits
Click on any cell in the habit grid to mark it as complete (white) or incomplete (grey).

### Editing/Deleting Habits
Hover over a habit row and click the three-dot menu to edit or delete it.

### Viewing Progress
- **Today's Progress**: Shows how many habits you've completed today
- **30-Day Average**: Your overall completion rate
- **Top Performance**: Your best-performing habits ranked by completion rate
- **Weekly Progress Chart**: Visual trend of your completion rate over time

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Recharts** for the progress chart
- **Lucide React** for icons
- **localStorage** for data persistence

## Project Structure

```
habit-tracker/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── StatsPanel.tsx
│   │   ├── WeeklyChart.tsx
│   │   ├── HabitGrid.tsx
│   │   ├── HabitModal.tsx
│   │   └── Icon.tsx
│   ├── utils/
│   │   └── dateUtils.ts
│   ├── types.ts
│   ├── useHabitStore.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## Future: Spring Boot Backend

When you're ready to add a backend, the frontend is prepared for API integration. You'll need to:

1. Create a Spring Boot project with REST endpoints
2. Replace localStorage calls in `useHabitStore.ts` with API calls
3. Add authentication if needed

Suggested endpoints:
- `GET /api/habits` - List all habits
- `POST /api/habits` - Create a habit
- `PUT /api/habits/:id` - Update a habit
- `DELETE /api/habits/:id` - Delete a habit
- `GET /api/completions` - Get completions for date range
- `POST /api/completions` - Toggle completion

## License

MIT
