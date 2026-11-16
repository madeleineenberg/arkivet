import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // Samma alias som "paths" i tsconfig.json.
    alias: { '@': fileURLToPath(new URL('./', import.meta.url)) },
  },
});
