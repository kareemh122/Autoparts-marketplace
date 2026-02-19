import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Disable CSS processing - using Tailwind CDN instead
  css: {
    postcss: null,
  },
  server: {
    port: 5173,
    open: true,
  },
});
