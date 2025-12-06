import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedNodeId: null,
  validationErrors: {}, // nodeId -> [errors]
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedNodeId(state, action) {
      state.selectedNodeId = action.payload;
    },
    setValidationErrors(state, action) {
      state.validationErrors = action.payload || {};
    },
  },
});

export const { setSelectedNodeId, setValidationErrors } = uiSlice.actions;
export default uiSlice.reducer;
