import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
  cart: [],
};

export const ecommSlice = createSlice({
  name: "ecomm",
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const existing = state.cart.find((item) => item.id === payload.id);
      if (existing) {
        existing.quantity += payload.quantity || 1;
      } else {
        state.cart.push({ ...payload, quantity: payload.quantity || 1 });
      }
    },
    removeCart: (state, { payload }) => {
      state.cart.find((item) => item.id !== payload.id);
    },
  },
});

export const { addToCart } = ecommSlice.actions;

export default ecommSlice.reducer;
