
import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import CartItem from "../Components/CartItem";

const Cart = () => {
  const cartData = useSelector((store) => store.product.cart);
  const cartArray = Object.values(cartData);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <Navbar />

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Review your selected products
          </p>
        </div>

        {/* Cart Items */}
        <div className="space-y-5">
          {cartArray.map(function (cartObj) {
            return (
              <CartItem
                key={cartObj.data.id}
                data={cartObj}
              />
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Cart;
