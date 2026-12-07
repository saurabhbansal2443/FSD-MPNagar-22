import { createSlice } from "@reduxjs/toolkit";

const intialState = {
  count: 0,
  value: 100,
  n: 78,
};

export const CounterSlice = createSlice({
  name: "Counter",
  intialState,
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

export const { increment, decrement, increaseByValue } = CounterSlice.actions;

export default CounterSlice.reducer;
