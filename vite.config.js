import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub project pages are served from /Portfolio-Website/
  base: mode === "production" ? "/Portfolio-Website/" : "/",
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
}));
