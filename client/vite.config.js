import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { getApiProxyTarget } from "../vite-api-proxy.js";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: getApiProxyTarget(),
        changeOrigin: true,
      },
      "/uploads": {
        target: getApiProxyTarget(),
        changeOrigin: true,
      },
    },
  },
});
