// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://brunorosetijobs-a11y.github.io',
  base: '/portal-ovinos',
  integrations: [sitemap()],
});
