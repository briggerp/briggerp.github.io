import react from '@vitejs/plugin-react';
import sirv from 'sirv';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    {
      // Images, videos and PDFs live in /resources at the repository root,
      // where GitHub Pages serves them. Serve the same folder in development.
      name: 'serve-resources',
      configureServer(server) {
        server.middlewares.use('/resources', sirv('../resources', { dev: true }));
      },
    },
  ],
});
