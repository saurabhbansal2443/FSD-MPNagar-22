import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import ProductCard from "../Components/ProductCard";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const wishlistData = useSelector((store) => store.product.wishlist);
  const cartData = useSelector((store) => store.product.cart);
  let wishlistArray = Object.values(wishlistData);

  wishlistArray = wishlistArray.filter(function (pObj) {
    return cartData[pObj.id] ? false : true;
  });

  return (
    <div>
      <Navbar />
      <div className="w-full px-6 py-8">
        {wishlistArray.length == 0 ? (
          <EmptyWishlist />
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Explore your Wishlist Products
                </p>
              </div>

              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {wishlistArray.length} Products
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistArray.map((productData) => (
                <ProductCard
                  screen={"wishlist"}
                  key={productData.id}
                  data={productData}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

function EmptyWishlist() {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-14 w-14 text-blue-600 dark:text-blue-400"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.836L5.5 7.5m0 0h14.25l-1.5 8.25H7L5.5 7.5Zm1.5 8.25-1.5 1.5a1.5 1.5 0 0 0 1.06 2.56h11.69"
          />
          <circle cx="8.25" cy="21" r="1" />
          <circle cx="17.25" cy="21" r="1" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Your Wishlist is empty!
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
        Looks like you haven't added anything to your wishlist yet. Explore our
        collection and find something you'll love.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

// 1) Show the products only which are not in cart but in wishlist
// 2) Move to cart a)Remove from wishlist b)add to cart
// 3) Wishlist button on top right should be X which should remove the product from wishlist
