import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Be Better",
        short_name: "BeBetter",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#f09124ff",
        icons: [
          {
            src: "icons/logo_192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/logo_512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
