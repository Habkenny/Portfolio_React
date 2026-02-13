import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../hooks/useTheme.jsx";

/**
 * ThemeToggleButton Component
 * Animated theme toggle button with Framer Motion
 * Displays rotating sun/moon icons with smooth transitions
 */
const ThemeToggleButton = () => {
  const { theme, toggleTheme, isTransitioning } = useTheme();

  const iconVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      scale: 0,
      rotate: 180,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.06,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <motion.button
      className="theme-toggle"
      onClick={toggleTheme}
      disabled={isTransitioning}
      aria-label="Toggle theme"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.span
        key={theme}
        variants={iconVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {theme === "dark" ? "☀" : "☽"}
      </motion.span>
    </motion.button>
  );
};

export default ThemeToggleButton;
