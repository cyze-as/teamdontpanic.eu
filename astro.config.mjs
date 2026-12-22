import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://teamdontpanic.eu',
  output: 'static',
  build: {
    format: 'file',
  },
  integrations: [react()],
  vite: {
    build: {
      // Deliberately expose source maps for outside-in monitoring demo.
      sourcemap: true,
    },
  },
});
