import { useState } from "react";
import Home from "./Screens/Home";
import Cart from "./Screens/Cart";
// import Wishlist from "./Screens/Wishlist";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Category from "./Screens/Category";
import Pdp from "./Screens/Pdp";
import { lazy, Suspense } from "react";
import { ThemeContext } from "./ThemeContext";
// Implemented Lazy loading 
const Wishlist = lazy(() => import("./Screens/Wishlist"));

const App = () => {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div
        data-theme={theme}
        className="min-h-screen bg-white text-gray-900 transition-colors duration-200 dark:bg-gray-950 dark:text-gray-100"
      >
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route
              path="/wishlist"
              element={
                <Suspense fallback={<div>...loading</div>}>
                  <Wishlist />
                </Suspense>
              }
            />
            <Route path="/category/:slug" element={<Category />} />
            <Route path="/product/:id" element={<Pdp />} />
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
