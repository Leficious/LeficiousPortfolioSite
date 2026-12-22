import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes("node_modules")) {
                if (id.includes("react-router")) return "router-vendor";
                if (id.includes("react-dom") || id.includes("/react/") || id.includes("\\react\\")) {
                  return "react-vendor";
                }
              }
            },
          },
        },
      },
}));
