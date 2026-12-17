import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@tauri-apps/api/event": resolve("demo/bridge.ts"),
      "@tauri-apps/api/core": resolve("demo/bridge.ts"),
    },
  },
  build: {
    rollupOptions: {
      input: { site: resolve("index.html"), desktop: resolve("demo.html") },
    },
  },
});
