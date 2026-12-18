import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://novacomputers.netlify.app',
  integrations: [sitemap({ filter: (page) => !page.includes('/contact/bedankt/') })],
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
});
