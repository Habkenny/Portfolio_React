import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [isMounted, setIsMounted] = useState(false);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setIsMounted(true);
  }, []);

  // Apply theme to document
  const applyTheme = (themeName) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themeName);

    if (themeName === "light") {
      root.style.setProperty("--bg-primary", "#ffffff");
      root.style.setProperty("--bg-secondary", "#f5f5f5");
      root.style.setProperty("--bg-tertiary", "#efefef");
      root.style.setProperty("--text-primary", "#1a1a1a");
      root.style.setProperty("--text-secondary", "#4a4a4a");
      root.style.setProperty("--text-muted", "#8a8a8a");
      root.style.setProperty("--border-color", "#d0d0d0");
      root.style.setProperty("--card-bg", "#f9f9f9");
      root.style.setProperty("--shadow", "rgba(0, 0, 0, 0.1)");
      root.style.setProperty("--shadow-lg", "rgba(0, 0, 0, 0.15)");
    } else {
      root.style.setProperty("--bg-primary", "#0a0a0a");
      root.style.setProperty("--bg-secondary", "#141414");
      root.style.setProperty("--bg-tertiary", "#1a1a1a");
      root.style.setProperty("--text-primary", "#ffffff");
      root.style.setProperty("--text-secondary", "#b0b0b0");
      root.style.setProperty("--text-muted", "#6b6b6b");
      root.style.setProperty("--border-color", "#2a2a2a");
      root.style.setProperty("--card-bg", "#1a1a1a");
      root.style.setProperty("--shadow", "rgba(0, 0, 0, 0.3)");
      root.style.setProperty("--shadow-lg", "rgba(0, 0, 0, 0.5)");
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isMounted }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
