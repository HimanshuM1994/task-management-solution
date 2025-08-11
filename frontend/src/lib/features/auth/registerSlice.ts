import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthResponse } from '@/types';

interface RegisterState {
  user: AuthResponse['user'] | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const registerUser = createAsyncThunk<AuthResponse, { name: string; email: string; password: string }>(
  'register/registerUser',
  async (formData) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (!res.ok) throw new Error('Registration failed');
    return res.json();
  }
);

const initialState: RegisterState = { user: null, token: null, isLoading: false, error: null };

const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s) => { s.isLoading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, { payload }) => {
        s.isLoading = false;
        s.user = payload.user;
        s.token = payload.token;
        localStorage.setItem('token', payload.token); // store token
      })
      .addCase(registerUser.rejected, (s, action) => { s.isLoading = false; s.error = action.error.message || 'Registration failed'; });
  },
});

export default registerSlice.reducer;
