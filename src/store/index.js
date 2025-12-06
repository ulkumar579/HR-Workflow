import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice.js';
import simulationReducer from './simulationSlice.js';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    simulation: simulationReducer,
  },
});
