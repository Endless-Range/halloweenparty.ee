import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false, // We'll use our existing global styles
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'et'],
    routing: {
      prefixDefaultLocale: true, // Forces /en and /et paths
      redirectToDefaultLocale: false, // Prevents automatic redirect
    },
  },
  output: 'static', // SSG for best SEO
  trailingSlash: 'never', // Force no trailing slashes - redirects /en/ to /en
  build: {
    format: 'directory', // Creates clean URLs
  },
});
