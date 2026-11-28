// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://paulo-b.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The About page was merged into the homepage; keep old links working.
  redirects: { '/about': '/#about' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
