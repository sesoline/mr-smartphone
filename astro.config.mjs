import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio de producción. Se usa para el canonical, Open Graph y el sitemap.
export default defineConfig({
  site: 'https://mr-smartphone.uk',
  output: 'static',
  compressHTML: true,
  integrations: [sitemap()],
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
