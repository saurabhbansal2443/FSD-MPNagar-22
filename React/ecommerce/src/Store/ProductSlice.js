import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
  wishlist: {},
  productsData: {},
  categoryData: {},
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
    addToWishlist: (state, action) => {
      let productData = action.payload;
      state.wishlist = {
        ...state.wishlist,
        [productData.id]: productData,
      };
    },
    removeFromWishlist: (state, action) => {
      let id = action.payload;
      delete state.wishlist[id];
    },
    addProductData: (state, action) => {
      let data = action.payload;
      state.productsData[data.id] = data;
    },
    addProductsArray: (state, action) => {
      let productsArray = action.payload;
      productsArray.forEach(function (productData) {
        state.productsData[productData.id] = productData;
      });
    },
    addCategoryData: (state, action) => {
      let { slug, categoryData } = action.payload;
      state.categoryData[slug] = categoryData;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQunatity,
  decreaseQunatity,
  addToWishlist,
  removeFromWishlist,
  addProductData,
  addProductsArray,
  addCategoryData,
} = ProductSlice.actions;

export default ProductSlice.reducer;
