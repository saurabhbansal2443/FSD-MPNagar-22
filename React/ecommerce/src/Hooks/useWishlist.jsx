import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../Store/ProductSlice";

const useWishlist = (data) => {
  const wishlistData = useSelector((store) => store.product.wishlist);
  const dispatch = useDispatch();
  function isProductInWishlist() {
    return wishlistData[data?.id] ? true : false;
  }
  function handleWishlist() {
    if (isProductInWishlist()) {
      dispatch(removeFromWishlist(data?.id));
    } else {
      dispatch(addToWishlist(data));
    }
  }
  return { isProductInWishlist, handleWishlist };
};

export default useWishlist;
