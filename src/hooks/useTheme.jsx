import { createContext, useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [isMounted, setIsMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setIsMounted(true);
  }, []);

  // Apply theme to document with smooth transitions
  const applyTheme = (themeName) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themeName);
    // Add animated overlay flash for extra polish
    const flash = document.createElement("div");
    flash.className = "theme-flash";
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 650);
    // No inline style changes needed; CSS variables are handled via [data-theme]
  };

  // Toggle theme with animation
  const toggleTheme = () => {
    setIsTransitioning(true);
    const newTheme = theme === "dark" ? "light" : "dark";

    // Apply theme change
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    // End transition after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 600);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, isMounted, isTransitioning }}
    >
      <AnimatePresence mode="wait">
        {isMounted && (
          <motion.div
            key={theme}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1], // cubic-bezier(0.4, 0, 0.2, 1)
            }}
            style={{ width: "100%" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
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
