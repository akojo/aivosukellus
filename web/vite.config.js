import { defineConfig } from "vite";

export default defineConfig({
  // The Firebase SDK alone is ~600 kB minified (~190 kB gzipped).
  build: { target: "es2022", chunkSizeWarningLimit: 800 },
  server: {
    port: 5173,
    // In development the Firebase web config comes from the hosting emulator.
    proxy: { "/__": "http://localhost:5050" },
  },
});
