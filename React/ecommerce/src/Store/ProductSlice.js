import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
};

// DataCart  = { id : {data : {complete Data of product } , Qunatity : 2 } }

export const ProductSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let productData = action.payload;

      state.cart = {
        ...state.cart,
        [productData.id]: {
          data: productData,
          quantity: 1,
        },
      };
    },
    removeFromCart: (state, action) => {
      let id = action.payload;
      delete state.cart[id];
    },
    increaseQunatity: (state, action) => {
      let id = action.payload;
      state.cart[id].quantity += 1;
    },
    decreaseQunatity: (state, action) => {
      let id = action.payload;

      if (state.cart[id].quantity == 1) {
        delete state.cart[id];
      } else {
        state.cart[id].quantity -= 1;
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQunatity, decreaseQunatity } =
  ProductSlice.actions;

export default ProductSlice.reducer;
