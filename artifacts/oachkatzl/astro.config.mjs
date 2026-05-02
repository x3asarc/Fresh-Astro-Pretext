import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oachkatzl.com',
  output: 'static',
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  integrations: [
    tailwind({
      configFile: './tailwind.config.mjs',
    }),
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: {
          de: 'de-AT',
          en: 'en-US',
          fr: 'fr-FR',
          cs: 'cs-CZ',
          it: 'it-IT',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en', 'fr', 'cs', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  server: {
    port: parseInt(process.env.PORT || '4321'),
    host: '0.0.0.0',
  },
  vite: {
    server: {
      allowedHosts: ['.replit.dev', '.janeway.replit.dev', '.repl.co', 'localhost'],
    },
  },
});
