import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site, missingSettings } from './src/data/site.ts';

const missing = missingSettings();
if (missing.length) {
  console.warn(`\n[site] Still to fill in src/data/site.ts: ${missing.join(', ')}\n`);
}

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !['/404', '/paid-ads/'].some((hidden) => page.includes(hidden)) })],
});
