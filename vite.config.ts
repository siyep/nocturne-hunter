import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { dstatusThemePlugin } from "dstatus/theme-vite";

export default defineConfig({
  base: "./",
  plugins: [react(), dstatusThemePlugin()],
  css: { postcss: {} },
  build: {
    outDir: "dist",
    modulePreload: false,
    rollupOptions: { output: { chunkFileNames: "assets/[name].js" } },
    sourcemap: false,
  },
});
