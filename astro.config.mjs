import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NOTA: reemplaza `site` por el dominio real antes de publicar.
// Se usa para el canonical, Open Graph y el sitemap.
export default defineConfig({
  site: 'https://mrsmartphone.example',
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
