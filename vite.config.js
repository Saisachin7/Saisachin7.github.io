import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path configuration for GitHub Pages:
// - './' works out-of-the-box for both root domains (username.github.io)
//   and project subpaths (username.github.io/repository-name/).
// - Optionally override via VITE_BASE_PATH, e.g. VITE_BASE_PATH=/my-portfolio/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
