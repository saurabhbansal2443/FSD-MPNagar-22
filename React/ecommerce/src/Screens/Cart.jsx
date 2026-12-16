import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import CartItem from "../Components/CartItem";

const Cart = () => {
  const cartData = useSelector((store) => store.product.cart);
  const cartArray = Object.values(cartData);

  return (
    <div>
      <Navbar />
      <h1>Cart Items </h1>
      {cartArray.map(function (cartObj) {
        return <CartItem key={cartObj.data.id} data={cartObj} />;
      })}
    </div>
  );
};

export default Cart;
