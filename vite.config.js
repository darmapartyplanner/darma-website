import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function spaFallbackPlugin() {
  return {
    name: "spa-fallback-admin",
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexHtml = path.join(distDir, "index.html");
      if (!fs.existsSync(indexHtml)) return;
      fs.copyFileSync(indexHtml, path.join(distDir, "404.html"));
      const adminDir = path.join(distDir, "admin");
      fs.mkdirSync(adminDir, { recursive: true });
      fs.copyFileSync(indexHtml, path.join(adminDir, "index.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), spaFallbackPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-three": ["three"],
        },
      },
    },
  },
});
