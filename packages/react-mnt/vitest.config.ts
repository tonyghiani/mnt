import { defineConfig } from 'vitest/config';

import packageJson from './package.json';

export default defineConfig({
  test: {
    name: packageJson.name,
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}']
  }
});
