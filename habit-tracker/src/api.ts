const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8080/api';

// Types matching backend DTOs
export interface HabitDTO {
  id: number;
  name: string;
  icon: string;
  displayOrder: number;
  createdAt: string;
}

export interface CompletionDTO {
  habitId: number;
  date: string;
  completed: boolean;
}

// Generic fetch wrapper with error handling
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

// ==================== HABITS API ====================

export const habitsApi = {
  getAll: (): Promise<HabitDTO[]> => 
    fetchApi('/habits'),

  getById: (id: number): Promise<HabitDTO> => 
    fetchApi(`/habits/${id}`),

  create: (name: string, icon: string): Promise<HabitDTO> =>
    fetchApi('/habits', {
      method: 'POST',
      body: JSON.stringify({ name, icon }),
    }),

  update: (id: number, name: string, icon: string): Promise<HabitDTO> =>
    fetchApi(`/habits/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name, icon }),
    }),

  delete: (id: number): Promise<void> =>
    fetchApi(`/habits/${id}`, { method: 'DELETE' }),

  reorder: (habitIds: number[]): Promise<HabitDTO[]> =>
    fetchApi('/habits/reorder', {
      method: 'PUT',
      body: JSON.stringify({ habitIds }),
    }),
};

// ==================== COMPLETIONS API ====================

export const completionsApi = {
  getByDateRange: (startDate: string, endDate: string): Promise<CompletionDTO[]> =>
    fetchApi(`/completions?startDate=${startDate}&endDate=${endDate}`),

  toggle: (habitId: number, date: string): Promise<CompletionDTO> =>
    fetchApi('/completions/toggle', {
      method: 'POST',
      body: JSON.stringify({ habitId, date }),
    }),
};
