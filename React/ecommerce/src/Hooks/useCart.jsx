import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  increaseQunatity,
  decreaseQunatity,
} from "../Store/ProductSlice";

const useCart = (data) => {
  const cartData = useSelector((store) => store.product.cart);
  const dispatch = useDispatch();

  function handleCart() {
    if (isProductInCart) {
      dispatch(removeFromCart(data?.id));
    } else {
      dispatch(addToCart(data));
    }
  }

  function changeQuantity(add) {
    if (add) {
      dispatch(increaseQunatity(data?.id));
    } else {
      dispatch(decreaseQunatity(data?.id));
    }
  }

  const isProductInCart = cartData[data?.id] ? true : false;

  return { isProductInCart, handleCart, changeQuantity };
};

export default useCart;

// return -- function (addTocart , removeTO cart ) , isProductINCart
