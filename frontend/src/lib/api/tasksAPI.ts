import { Task } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token'); 
  return { Authorization: `Bearer ${token}` };
};

const tasksAPI = {

  async getByUser(userId: number, page = 1, limit = 10): Promise<Task[]> {
    const res = await fetch(
      `${API_BASE_URL}/tasks?userId=${userId}&page=${page}&limit=${limit}`,
      {
        headers: { ...getAuthHeader() },
      }
    );
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
  },

  async create(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const res = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(task),
    });
    if (!res.ok) throw new Error('Failed to create task');
    return res.json();
  },

  async update(id: number, updates: Partial<Task>): Promise<Task> {
    const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update task');
    return res.json();
  },

  async remove(id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete task');
  },
};

export default tasksAPI;
