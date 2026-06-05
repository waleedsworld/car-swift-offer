import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Route-level code splitting (React.lazy in App.tsx) does the heavy lifting:
    // each page ships in its own chunk instead of one ~1.4 MB monolith, and
    // Rollup automatically factors shared vendor code into common chunks with
    // correct initialization order. Heavy, route-specific libraries such as
    // recharts (admin/dashboard charts) end up in those lazily-loaded route
    // chunks and no longer weigh down the public landing page.
    chunkSizeWarningLimit: 900,
  },
}));
