import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  expression: "",
  result: "",
  recentlyCalculated: false,
  memoryValue: null,
};

const clearAfterResult = (state) => {
  state.expression = "";
  state.result = "";
  state.recentlyCalculated = false;
};

const calcSlice = createSlice({
  name: "calc",
  initialState,
  reducers: {
    addInput(state, action) {
      if (state.recentlyCalculated) {
        clearAfterResult(state);
      }
      state.expression += action.payload;
    },
    computeResult(state) {
      try {
        const evaluated = Function(`return (${state.expression})`)();
        state.result = String(evaluated);
        state.recentlyCalculated = true;
      } catch {
        alert("expression not valid");
        clearAfterResult(state);
      }
    },
    resetInput(state) {
      clearAfterResult(state);
    },
    removeLast(state) {
      if (!state.recentlyCalculated) {
        state.expression = state.expression.slice(0, -1);
      }
    },
    saveToMemory(state) {
      if (state.result !== "") {
        state.memoryValue = state.result;
      }
    },
    recallFromMemory(state) {
      if (state.memoryValue !== null) {
        if (state.recentlyCalculated) {
          clearAfterResult(state);
        }
        state.expression += state.memoryValue;
      }
    },
    clearMemory(state) {
      state.memoryValue = null;
    },
  },
});

export const {
  addInput,
  computeResult,
  resetInput,
  removeLast,
  saveToMemory,
  recallFromMemory,
  clearMemory,
} = calcSlice.actions;

export default calcSlice.reducer;
