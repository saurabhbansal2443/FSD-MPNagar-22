import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../Store/ProductSlice";

const useCart = (data) => {
  const { id } = data;
  const cartData = useSelector((store) => store.product.cart);
  const dispatch = useDispatch();

  function handleCart() {
    if (isProductInCart) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(addToCart(data));
    }
  }

  const isProductInCart = cartData[id] ? true : false;

  return { isProductInCart, handleCart };
};

export default useCart;

// return -- function (addTocart , removeTO cart ) , isProductINCart
