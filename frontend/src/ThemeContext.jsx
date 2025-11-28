import React, { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  // Apply theme to <html> tag
  useEffect(() => {
    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const systemTheme = mq.matches ? "dark" : "light";
      document.documentElement.className = systemTheme;

      mq.addEventListener("change", (e) => {
        document.documentElement.className = e.matches ? "dark" : "light";
      });
    } else {
      document.documentElement.className = theme;
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
