import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://<user>.github.io/fornina-5/
// Only the production build uses the /fornina-5/ base; `npm run dev` stays on /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/fornina-5/' : '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}));
