
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const item = state.find(p => p.id === action.payload.id);

      if (!item) {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart: (state, action) =>
      state.filter(item => item.id !== action.payload),

    increaseQuantity: (state, action) => {
      const item = state.find(p => p.id === action.payload);
      if (item) item.quantity++;
    },

    decreaseQuantity: (state, action) => {
      const item = state.find(p => p.id === action.payload);
      if (item && item.quantity > 1) item.quantity--;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} = cartSlice.actions;

export default cartSlice.reducer;
