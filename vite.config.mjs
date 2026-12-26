import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Bhaskara-React/',
  plugins: [react()],
  build: {
    outDir: 'build',
  },
});
