import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '../utils/api';

const USE_API = false;

export const fetchEntities = createAsyncThunk('entities/fetch', async (_, { rejectWithValue }) => {
  if (USE_API) {
    try {
      const response = await axiosInstance.get('/entities');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error fetching data');
    }
  }

  const stored = localStorage.getItem('entities');
  return stored ? JSON.parse(stored) : [];
});

export const addEntity = createAsyncThunk('entities/add', async (entity, { rejectWithValue }) => {
  if (USE_API) {
    try {
      const response = await axiosInstance.post('/entities', entity);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error adding data');
    }
  }

  const newEntity = { ...entity, id: Date.now().toString() };
  const stored = JSON.parse(localStorage.getItem('entities') || '[]');
  const updated = [...stored, newEntity];
  localStorage.setItem('entities', JSON.stringify(updated));
  return newEntity;
});

export const editEntity = createAsyncThunk('entities/edit', async ({ id, data }, { rejectWithValue }) => {
  if (USE_API) {
    try {
      const response = await axiosInstance.put(`/entities/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error updating data');
    }
  }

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
  if (USE_API) {
    try {
      await axiosInstance.delete(`/entities/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error deleting data');
    }
  }

  const stored = JSON.parse(localStorage.getItem('entities') || '[]');
  const updated = stored.filter(item => item.id !== id);
  localStorage.setItem('entities', JSON.stringify(updated));
  return id;
});

const initialState = {
  items: [],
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
      .addCase(fetchEntities.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchEntities.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEntities.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(addEntity.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addEntity.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addEntity.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(editEntity.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(editEntity.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(e => e.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(editEntity.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(removeEntity.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(removeEntity.fulfilled, (state, action) => {
        state.items = state.items.filter(e => e.id !== action.payload);
      })
      .addCase(removeEntity.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { clearError } = entitySlice.actions;
export default entitySlice.reducer;



