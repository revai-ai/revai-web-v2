import { defineConfig } from 'vite';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: {
    port: 5180,
    strictPort: true,
    host: true,
  },
  build: {
    target: 'esnext',
    assetsInlineLimit: 0,
    // Multi-page app: each route is a real HTML entry, so deep links work as plain
    // static files (no SPA server fallback required). main.js renders the page that
    // matches location.pathname.
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        voice: resolve(__dirname, 'sluzby/hlasovi-agenti/index.html'),
        automation: resolve(__dirname, 'sluzby/automatizace-procesu/index.html'),
        webDev: resolve(__dirname, 'sluzby/tvorba-modernich-webu/index.html'),
        aiapp: resolve(__dirname, 'sluzby/ai-app-development/index.html'),
        pricing: resolve(__dirname, 'cenik/index.html'),
        projects: resolve(__dirname, 'projekty/index.html'),
        references: resolve(__dirname, 'reference/index.html'),
        blog: resolve(__dirname, 'blog/index.html'),
        contact: resolve(__dirname, 'kontakt/index.html'),
        gdpr: resolve(__dirname, 'gdpr/index.html'),
      },
    },
  },
});
