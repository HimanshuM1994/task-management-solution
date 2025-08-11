export type FilterStatus = 'all' | 'pending' | 'in-progress' | 'completed';
export type SortBy = 'dueDate' | 'priority' | 'status' | 'created';
export type SortOrder = 'asc' | 'desc';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  highPriority: number;
}
export interface User {
  id: number;
  name: string;
  email: string;
  password?: string; 
  createdAt: string;
  updatedAt: string;
}
export type AuthResponse = {
  user: User;
  token: string;
};