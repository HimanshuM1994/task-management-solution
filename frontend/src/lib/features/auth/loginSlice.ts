import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthResponse } from '@/types';

interface LoginState {
  user: AuthResponse['user'] | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const loginUser = createAsyncThunk<AuthResponse, { email: string; password: string }>(
  'login/loginUser',
  async (formData) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  }
);

const initialState: LoginState = { user: null, token: null, isLoading: false, error: null };

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.isLoading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, { payload }) => {
        s.isLoading = false;
        s.user = payload.user;
        s.token = payload.token;
        localStorage.setItem('token', payload.token); // store token
      })
      .addCase(loginUser.rejected, (s, action) => { s.isLoading = false; s.error = action.error.message || 'Login failed'; });
  },
});

export default loginSlice.reducer;
