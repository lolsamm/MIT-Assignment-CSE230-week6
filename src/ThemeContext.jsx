import { createContext, useState, useEffect } from 'react';

// Create the context
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Read from local storage on first load, or default to 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("appTheme") || "light";
  });

  // Whenever the theme changes, save it to local storage
  useEffect(() => {
    localStorage.setItem("appTheme", theme);
    // Also add the class to the body so the CSS works
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}