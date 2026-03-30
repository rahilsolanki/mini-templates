import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import entityReducer from './entitySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    entities: entityReducer,
  },
});
