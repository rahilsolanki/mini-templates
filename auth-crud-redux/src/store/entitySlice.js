import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '../utils/api';

/* 
  TOGGLE: Set this to true to use a real API backend.
  Set this to false to use purely local Redux state and localStorage.
*/
const USE_API = false;

/* --- ASYNC THUNKS (Handles both API and Local logic) --- */

export const fetchEntities = createAsyncThunk('entities/fetch', async (_, { rejectWithValue }) => {
  /* API ONLY */
  if (USE_API) {
    try {
      const response = await axiosInstance.get('/entities');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error fetching data');
    }
  }

  /* LOCAL ONLY: Load from localStorage on fetch */
  const stored = localStorage.getItem('entities');
  return stored ? JSON.parse(stored) : [];
});

export const addEntity = createAsyncThunk('entities/add', async (entity, { rejectWithValue }) => {
  /* API ONLY */
  if (USE_API) {
    try {
      const response = await axiosInstance.post('/entities', entity);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error adding data');
    }
  }

  /* LOCAL ONLY: Generate ID and save to localStorage */
  const newEntity = { ...entity, id: Date.now().toString() };
  const stored = JSON.parse(localStorage.getItem('entities') || '[]');
  const updated = [...stored, newEntity];
  localStorage.setItem('entities', JSON.stringify(updated));
  return newEntity;
});

export const editEntity = createAsyncThunk('entities/edit', async ({ id, data }, { rejectWithValue }) => {
  /* API ONLY */
  if (USE_API) {
    try {
      const response = await axiosInstance.put(`/entities/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error updating data');
    }
  }

  /* LOCAL ONLY: Update in localStorage */
  const stored = JSON.parse(localStorage.getItem('entities') || '[]');
  const index = stored.findIndex(item => item.id === id);
  if (index !== -1) {
    stored[index] = { ...stored[index], ...data };
    localStorage.setItem('entities', JSON.stringify(stored));
    return stored[index];
  }
  return rejectWithValue('Item not found');
});

export const removeEntity = createAsyncThunk('entities/remove', async (id, { rejectWithValue }) => {
  /* API ONLY */
  if (USE_API) {
    try {
      await axiosInstance.delete(`/entities/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error deleting data');
    }
  }

  /* LOCAL ONLY: Filter from localStorage */
  const stored = JSON.parse(localStorage.getItem('entities') || '[]');
  const updated = stored.filter(item => item.id !== id);
  localStorage.setItem('entities', JSON.stringify(updated));
  return id;
});

/* --- INITIAL STATE --- */
const getInitialItems = () => {
  const stored = localStorage.getItem('entities');
  if (stored) return JSON.parse(stored);
  return [
    { id: '1', title: 'System Security Protocol', description: 'Standard operating procedure for network isolation.' },
    { id: '2', title: 'User Analytics Root', description: 'Base configuration for tracking system engagement.' }
  ];
};

const initialState = {
  items: getInitialItems(),
  loading: false,
  error: null
};

const entitySlice = createSlice({
  name: 'entities',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchEntities.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchEntities.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEntities.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      // Add
      .addCase(addEntity.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // Edit
      .addCase(editEntity.fulfilled, (state, action) => {
        const index = state.items.findIndex(e => e.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      // Remove
      .addCase(removeEntity.fulfilled, (state, action) => {
        state.items = state.items.filter(e => e.id !== action.payload);
      });
  },
});

export const { clearError } = entitySlice.actions;
export default entitySlice.reducer;



