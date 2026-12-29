import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
  proxy: {
    "/lead-api": {
      target: "http://api.fynqua.com",
      changeOrigin: true,
      rewrite: (p) => p.replace(/^\/lead-api/, ""),
    },
  },
},
});
