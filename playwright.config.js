import { defineConfig } from '@playwright/test';

const output = 'node_modules/.cache/playwright-dist';
const baseURL = 'http://127.0.0.1:5199';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL },
  webServer: {
    command: `vite build --outDir ${output} && vite preview --outDir ${output} --host 127.0.0.1 --port 5199 --strictPort`,
    url: baseURL,
    env: { VITE_API_BASE_URL: '/api' }
  }
});
