import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/benjamin-goku-wikipedia-dev-blog/',
  server: {
    port: 3000,
    open: true,
  },
});
