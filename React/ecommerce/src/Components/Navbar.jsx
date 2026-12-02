import React, { useContext } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { ThemeContext } from "../App";

const Navbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);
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

          {/* Theme Toggle Button */}

          <label className="inline-flex items-center cursor-pointer">
            <input
              onClick={() => {
                setTheme(theme == "light" ? "dark" : "light");
              }}
              type="checkbox"
              value={theme}
              className="sr-only peer"
            />
            <div className="relative w-9 h-5 bg-blue-300     rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand"></div>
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
