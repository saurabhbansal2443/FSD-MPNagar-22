import React, { createContext, useState } from "react";

export const TContext = createContext();

const ThemeContext = (Children) => {
  const [theme, setTheme] = useState("light");

  return (
    <TContext.Provider value={{ theme, setTheme }}>
      <Children />
    </TContext.Provider>
  );
};

export default ThemeContext;
