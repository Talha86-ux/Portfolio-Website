import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Netlify serves the site from the domain root. GitHub project Pages
  // serves it from /Portfolio-Website/. NETLIFY is always "true" on Netlify builds.
  base:
    mode === "production" && process.env.NETLIFY !== "true"
      ? "/Portfolio-Website/"
      : "/",
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
}));
