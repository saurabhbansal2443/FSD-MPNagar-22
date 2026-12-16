import React from "react";
import useCart from "../Hooks/useCart";

const CartItem = ({ data }) => {
  const { quantity, data: productData } = data;
  const { title } = productData;
  const { handleCart, changeQuantity } = useCart(productData);
  return (
    <div>
      <p>{title}</p>
      <div>
        <button
          onClick={() => {
            changeQuantity(true);
          }}
        >
          +
        </button>
        {quantity}
        <button
          onClick={() => {
            changeQuantity();
          }}
        >
          -
        </button>
        <button
          onClick={() => {
            handleCart();
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default CartItem;
