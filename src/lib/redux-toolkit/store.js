import { configureStore } from "@reduxjs/toolkit";
import ecommSlice from "./slices/slice.js";
export const store = configureStore({
  reducer: { ecommSlice },
});
