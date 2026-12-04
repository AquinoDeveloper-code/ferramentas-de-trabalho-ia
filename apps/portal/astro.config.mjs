import { defineConfig } from 'astro/config';

// BASE_PATH permite publicar em subpasta (ex.: GitHub Pages em /ferramentas-de-trabalho-ia).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
