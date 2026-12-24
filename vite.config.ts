import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const backend = "http://localhost:2000";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    preprocessorOptions: {
      // Bootstrap 5 still uses Sass features that newer Sass versions warn about.
      scss: { quietDeps: true, silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"] },
    },
  },
  server: {
    port: 3000,
    proxy: { "/personaldata": backend, "/facebook-feed": backend },
  },
  // Apache serves the site from backend/build.
  build: { outDir: "backend/build", emptyOutDir: true },
  test: { environment: "happy-dom", include: ["src/**/*.test.{ts,tsx}"] },
});
