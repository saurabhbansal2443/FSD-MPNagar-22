import React, { useState } from "react";
import useCart from "../Hooks/useCart";
import useWishlist from "../Hooks/useWishlist";
import { Link } from "react-router-dom";
import Close from "../Icons/Close";

const CartItem = ({ data }) => {
  const { quantity, data: productData } = data;
  const { title, price, thumbnail, category, id } = productData;
  const { handleCart, changeQuantity } = useCart(productData);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { handleWishlist } = useWishlist(productData);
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
              // handleCart();
              setShowDeleteModal(() => {
                return true;
              });
            }}
            className="rounded-lg border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:border-red-900/50 dark:hover:bg-red-950"
          >
            Delete
          </button>
          {showDeleteModal && (
            <div
              style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5 dark:border-gray-800">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Remove Item
                  </h2>

                  <button
                    onClick={() => {
                      setShowDeleteModal(false);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    <Close />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="px-6 py-8 text-center">
                  {/* Icon */}
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/40">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.7}
                      stroke="currentColor"
                      className="h-8 w-8 text-red-500"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 7h12m-10 0V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7m-9 0 1 13h8l1-13M10 11v5m4-5v5"
                      />
                    </svg>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Are you sure?
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-500 dark:text-gray-400">
                    Do you want to remove this item from your shopping cart? You
                    can also move it to your wishlist for later.
                  </p>
                </div>

                {/* Modal Actions */}
                <div className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50 px-6 py-5 dark:border-gray-800 dark:bg-gray-950 sm:flex-row">
                  {/* Delete */}
                  <button
                    onClick={() => {
                      handleCart();
                    }}
                    className="flex-1 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-50 dark:border-red-900 dark:bg-gray-900 dark:text-red-400 dark:hover:bg-red-950"
                  >
                    Delete Item
                  </button>

                  {/* Move to Wishlist */}
                  <button
                    onClick={() => {
                      handleWishlist();
                      handleCart();
                    }}
                    className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
                  >
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItem;
