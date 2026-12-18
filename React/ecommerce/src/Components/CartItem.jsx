import React from "react";
import useCart from "../Hooks/useCart";
import { Link } from "react-router-dom";

const CartItem = ({ data }) => {
  const { quantity, data: productData } = data;
  const { title, price, thumbnail, category, id } = productData;

  const { handleCart, changeQuantity } = useCart(productData);

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
      {/* Product Image */}
      <Link
        to={`/product/${id}`}
        className="flex h-32 w-full shrink-0 i
      tems-center justify-center overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-800 sm:h-32 sm:w-36"
      >
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain p-3"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {category}
          </p>

          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </h2>

          <p className="mt-2 text-base font-semibold text-gray-700 dark:text-gray-300">
            ${price}
          </p>
        </div>

        {/* Quantity and Delete Controls */}
        <div className="flex flex-wrap items-center gap-5">
          {/* Quantity Selector */}
          <div className="flex items-center gap-4 rounded-xl border border-gray-200 px-3 py-2 dark:border-gray-700">
            <button
              onClick={() => {
                changeQuantity(true);
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-blue-950 dark:hover:text-blue-400"
            >
              +
            </button>

            <span className="min-w-5 text-center text-sm font-bold text-gray-900 dark:text-white">
              {quantity}
            </span>

            <button
              onClick={() => {
                changeQuantity();
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-blue-950 dark:hover:text-blue-400"
            >
              -
            </button>
          </div>

          {/* Delete Button */}
          <button
            onClick={() => {
              handleCart();
            }}
            className="rounded-lg border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:border-red-900/50 dark:hover:bg-red-950"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
