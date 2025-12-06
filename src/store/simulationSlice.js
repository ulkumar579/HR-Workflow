import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { simulateWorkflowApi } from '../api/mockApi.js';

export const simulateWorkflow = createAsyncThunk(
  'simulation/simulateWorkflow',
  async (workflowGraph, thunkAPI) => {
    console.log(thunkAPI);
    
    const res = await simulateWorkflowApi(workflowGraph);
    return res;
  }
);

const simulationSlice = createSlice({
  name: 'simulation',
  initialState: {
    result: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    clearSimulation(state) {
      state.result = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(simulateWorkflow.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(simulateWorkflow.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.result = action.payload;
      })
      .addCase(simulateWorkflow.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { clearSimulation } = simulationSlice.actions;
export default simulationSlice.reducer;
