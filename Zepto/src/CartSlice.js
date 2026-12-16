

import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],

  reducers: {
    // Add item to cart
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    // Remove item completely
    removeFromCart: (state, action) => {
      const itemIndex = state.findIndex(
        (item) => item.name === action.payload.name
      );

      if (itemIndex !== -1) {
        state.splice(itemIndex, 1);
      }
    },

    // Increase quantity
    incrementCart: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease quantity
    decrementCart: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // Clear entire cart
    clearCart: () => {
      return [];
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  incrementCart,
  decrementCart,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;

