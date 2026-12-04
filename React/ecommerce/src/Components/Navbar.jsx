
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { ThemeContext } from "../ThemeContext";

const Navbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  return (
    <nav
      className={`sticky top-0 z-40 w-full border-b shadow-sm transition-colors duration-200 ${
        isDark
          ? "bg-gray-950 border-gray-800"
          : "bg-white border-gray-100"
      }`}
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-8 px-6">

        {/* Logo */}
        <Link
          to="/"
          className={`shrink-0 text-3xl font-extrabold tracking-tight ${
            isDark ? "text-blue-400" : "text-blue-600"
          }`}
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
            className={`flex items-center gap-2 text-sm font-semibold transition-colors hover:text-blue-500 ${
              isDark ? "text-gray-200" : "text-gray-600"
            }`}
          >
            <Wishlist />
            <span className="hidden lg:block">Wishlist</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className={`flex items-center gap-2 text-sm font-semibold transition-colors hover:text-blue-500 ${
              isDark ? "text-gray-200" : "text-gray-600"
            }`}
          >
            <Cart />
            <span className="hidden lg:block">Cart</span>
          </Link>

          {/* Theme Toggle Button */}
          <label className="inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={isDark}
              onChange={() => {
                setTheme(isDark ? "light" : "dark");
              }}
              className="peer sr-only"
            />

            <div
              className={`relative h-5 w-9 rounded-full transition-colors duration-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:after:translate-x-4 ${
                isDark ? "bg-blue-600" : "bg-gray-300"
              }`}
            />
          </label>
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
