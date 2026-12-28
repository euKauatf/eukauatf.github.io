import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { gerarPaginas } from "./plugins/paginas.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), gerarPaginas()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
