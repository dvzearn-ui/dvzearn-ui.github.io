import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // During development the React app calls the backend at the same origin.
      "/api": "http://localhost:3001",
    },
  },
  build: {
    outDir: "dist",
  },
});
