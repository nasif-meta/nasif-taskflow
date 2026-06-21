export type Priority = 'High' | 'Medium' | 'Low';
export type Category = 'Work' | 'Personal' | 'Health' | 'Study' | 'Shopping' | 'Other';
export type Status = 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  dueDate: string;
  status: Status;
  createdAt: string;
  completedAt?: string;
}

export type FilterType = 'all' | 'pending' | 'completed' | 'today' | 'upcoming';
export type SortType = 'newest' | 'oldest' | 'priority' | 'dueDate';

export const CATEGORIES: Category[] = ['Work', 'Personal', 'Health', 'Study', 'Shopping', 'Other'];
export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];

export const CATEGORY_COLORS: Record<Category, string> = {
  Work: '#6366f1',
  Personal: '#a855f7',
  Health: '#14b8a6',
  Study: '#38bdf8',
  Shopping: '#f97316',
  Other: '#64748b',
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#22c55e',
};
