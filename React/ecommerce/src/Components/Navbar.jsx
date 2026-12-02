import React, { useContext } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { TContext } from "../Context/ThemeContext";

const Navbar = () => {
  const theme = useContext(TContext);
  console.log(theme);
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-8 px-6">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-3xl font-extrabold tracking-tight text-blue-600"
        >
          Nile
        </Link>

        {/* Search Bar */}
        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        {/* Navigation Links */}
        <div className="flex shrink-0 items-center gap-5">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-blue-600"
          >
            <Wishlist />

            <span className="hidden lg:block">Wishlist</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-blue-600"
          >
            <Cart />
            <span className="hidden lg:block">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-5 pb-4 md:hidden">
        <SearchBar />
      </div>
    </nav>
  );
};

export default Navbar;
