import { createSlice } from "@reduxjs/toolkit";

const initialData = {
  count: 10,
  value: 100,
  n: 78,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState: initialData,
  reducers: {
    increment: (state) => {
      state.count = state.count + 1;
    },
    decrement: (state) => {
      state.count = state.count - 1;
    },
    increaseByValue: (state, action) => {
      state.count = state.count + action.payload;
    },
  },
});

export const { increment, decrement, increaseByValue } = counterSlice.actions;

export default counterSlice.reducer;
