import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' – aplikácia funguje aj z podpriečinka (napr. GitHub Pages)
export default defineConfig({
  plugins: [react()],
  base: './',
});
