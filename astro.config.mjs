// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://paulo-b.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The About page was merged into the homepage; keep old links working.
  redirects: { '/about': '/#about' },
  vite: { plugins: [tailwindcss()] },
});
