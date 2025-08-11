// src/lib/features/tasks/tasksSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Task } from '@/types';
import tasksAPI from '@/lib/api/tasksAPI';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  tasks: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchTasksByUser = createAsyncThunk<Task[], number>(
  'tasks/fetchByUser',
  async (userId) => {
    return await tasksAPI.getByUser(userId);
  }
);

export const addTaskAsync = createAsyncThunk<Task, Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>(
  'tasks/add',
  async (task) => {
    return await tasksAPI.create(task);
  }
);

export const updateTaskAsync = createAsyncThunk<Task, { id: number; updates: Partial<Task> }>(
  'tasks/update',
  async ({ id, updates }) => {
    return await tasksAPI.update(id, updates);
  }
);

export const deleteTaskAsync = createAsyncThunk<number, number>(
  'tasks/delete',
  async (id) => {
    await tasksAPI.remove(id);
    return id;
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksByUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasksByUser.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.tasks = payload;
      })
      .addCase(fetchTasksByUser.rejected, (state, { error }) => {
        state.isLoading = false;
        state.error = error.message || 'Failed to load tasks';
      })
      .addCase(addTaskAsync.fulfilled, (state, { payload }) => {
        state.tasks.push(payload);
      })
      .addCase(updateTaskAsync.fulfilled, (state, { payload }) => {
        const idx = state.tasks.findIndex((t) => t.id === payload.id);
        if (idx !== -1) state.tasks[idx] = payload;
      })
      .addCase(deleteTaskAsync.fulfilled, (state, { payload }) => {
        state.tasks = state.tasks.filter((t) => t.id !== payload);
      });
  },
});

export default tasksSlice.reducer;
