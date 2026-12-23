import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  // On GitHub Pages the site lives in a folder named after the repository.
  base: mode === 'github-pages' ? '/govind-portfolio/' : '/',
  plugins: [react()],
  build: { target: 'es2022' },
}));
