import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",

  build: {
    // Improve build performance
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          typed: ["typed.js"],
        },
      },
    },
    // Optimize chunk size
    chunkSizeWarningLimit: 1000,
    // Enable source maps for production debugging (optional)
    sourcemap: false,
  },

  // Optimize dev server
  server: {
    port: 5173,
    open: true,
  },

  // Image optimization settings
  assetsInclude: ["**/*.JPG", "**/*.jpg", "**/*.png", "**/*.svg", "**/*.webp"],
});
