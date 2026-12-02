import { useState, createContext } from "react";
import Home from "./Screens/Home";
import Cart from "./Screens/Cart";
import Wishlist from "./Screens/Wishlist";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Category from "./Screens/Category";
import Pdp from "./Screens/Pdp";

export const ThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/product/:id" element={<Pdp />} />
        </Routes>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
};

export default App;
