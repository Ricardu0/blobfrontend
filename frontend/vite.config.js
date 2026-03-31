// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        // Adicione isso se o seu backend NÃO usa "/api" no código (ex: app.get('/clientes'))
        // rewrite: (path) => path.replace(/^\/api/, '')
      },
    },
  },
});