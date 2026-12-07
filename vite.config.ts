import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Publicado em https://<usuario>.github.io/game-life/. O endereço continua o mesmo de antes
// para o navegador abrir o mesmo banco local.
const base = "/game-life/";

declare const process: { env: Record<string, string | undefined> };

// Data da publicação + início do código do commit, mostrados no rodapé.
const versao = `${new Date().toISOString().slice(0, 10)} · ${process.env.GITHUB_SHA?.slice(0, 7) ?? "local"}`;

export default defineConfig({
  base,
  define: { __VERSAO__: JSON.stringify(versao) },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.png", "apple-touch-icon.png"],
      workbox: { globPatterns: ["**/*.{js,css,html,png}"] },
      manifest: {
        name: "Cofre",
        short_name: "Cofre",
        description: "Guarda uma senha neste aparelho.",
        lang: "pt-BR",
        theme_color: "#14171c",
        background_color: "#14171c",
        display: "standalone",
        start_url: base,
        scope: base,
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
    }),
  ],
});
