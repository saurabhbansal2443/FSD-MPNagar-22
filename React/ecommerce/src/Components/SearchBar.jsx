import React, { useState, useEffect, useRef } from "react";
import Search from "../Icons/Search";
import Close from "../Icons/Close";
import { Link } from "react-router-dom";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  let timerId = useRef(null);

  function onInputChnage(event) {
    setQuery(event.target.value);
  }

  async function getData() {
    if (query.trim().length == 0) return;
    console.log("GetData called for query", query);
    let apiData = await fetch(getApi(query));
    let data = await apiData.json();
    setProducts(data.products);
  }

  useEffect(
    function () {
      if (timerId.current) {
        clearTimeout(timerId.current);
      }
      timerId.current = setTimeout(getData, 300);
    },
    [query],
  );

  return (
    <div className="relative w-full max-w-xl">
      {/* Search Input */}
      <div className="flex h-12 items-center rounded-full border border-gray-200 bg-gray-50 px-4 transition-all focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:focus-within:bg-gray-800">
        <Search className="text-gray-500 dark:text-gray-400" />

        <input
          value={query}
          onChange={onInputChnage}
          type="text"
          placeholder="Search for products..."
          className="h-full w-full bg-transparent px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-100 dark:placeholder:text-gray-500"
        />
        <div
          onClick={() => {
            setQuery("");
          }}
        >
          {query.trim().length != 0 && (
            <Close className="cursor-pointer text-gray-500 dark:text-gray-400" />
          )}
        </div>
      </div>
      {query.trim().length != 0 && (
        <div className="absolute left-0 top-full z-50 mt-3 max-h-80 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-xl dark:border-gray-700 dark:bg-gray-900">
          {products.map(function (pObj) {
            return (
              <Link
                onClick={() => {
                  setQuery("");
                }}
                to={`/product/${pObj.id}`}
                key={pObj.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
                  <img
                    src={pObj.thumbnail}
                    alt={pObj.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <p className="line-clamp-1 text-sm font-medium text-gray-700 dark:text-gray-200">
                  {pObj.title}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchBar;

function getApi(product) {
  return `https://dummyjson.com/products/search?q=${product}`;
}
