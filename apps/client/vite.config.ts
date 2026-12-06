import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  define: {
    __ROUTE_MESSAGING_ENABLED__: "true"
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@repo/shared": path.resolve(__dirname, "../../packages/shared/src/index.ts"),
      "react-router-dom": path.resolve(__dirname, "./src/lib/react-router-dom-proxy.tsx"),
      "react-router-dom-original": "react-router-dom"
    }
  }
});
