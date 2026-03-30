import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '../utils/api';

/* 
  TOGGLE: Set this to true to use a real API backend.
  Set this to false to use purely local Redux state and mock authentication.
*/
const USE_API = false;

// Async thunk for login
export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
  const { email, password } = credentials;

  /* API ONLY: REMOVE IF NOT USING API */
  if (USE_API) {
    try {
      const response = await axiosInstance.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }

  /* LOCALSTORAGE ONLY: REMOVE IF USING API */
  if (email === 'user@example.com' && password === 'password123') {
    return {
      user: { id: 'static-user-1', name: 'Premium User', email: 'user@example.com' },
      token: 'static-mock-token-xyz-123'
    };
  }

  if (email && password.length >= 6) {
    return {
      user: { id: Date.now().toString(), name: email.split('@')[0], email },
      token: `mock-token-${Date.now()}`
    };
  }

  return rejectWithValue('Invalid credentials. Use user@example.com / password123');
});

// Async thunk for signup
export const registerUser = createAsyncThunk('auth/registerUser', async (userData, { rejectWithValue }) => {
  /* API ONLY: REMOVE IF NOT USING API */
  if (USE_API) {
    try {
      const response = await axiosInstance.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }

  /* LOCALSTORAGE ONLY: REMOVE IF USING API */
  const { name, email, password } = userData;
  if (name && email && password.length >= 6) {
    return {
      user: { id: Date.now().toString(), name, email },
      token: `mock-token-${Date.now()}`
    };
  }

  return rejectWithValue('Registration failed. Check your data.');
});

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    clearError: (state) => {
      state.error = null;
    },
    setUserFromStorage: (state) => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        state.user = JSON.parse(storedUser);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { logout, clearError, setUserFromStorage } = authSlice.actions;
export default authSlice.reducer;

