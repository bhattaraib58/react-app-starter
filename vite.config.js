import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true
  },
  test: {
    environment: 'jsdom',
    env: { VITE_API_BASE_URL: '' },
    setupFiles: ['./tests/setup.js'],
    coverage: { include: ['src/**/*.{js,jsx}'], exclude: ['src/main.jsx'] }
  }
});
