// @ts-check
import { defineConfig } from 'astro/config';

// User site: https://mosquerast3.github.io (repo must be named MosqueraSt3.github.io)
export default defineConfig({
  site: 'https://mosquerast3.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
