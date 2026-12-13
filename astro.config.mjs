// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { copyFile } from 'node:fs/promises';
import { REVIEWS_DIR, reviewPath } from './src/lib/paths';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks } from './src/lib/markdown-external-links.mjs';

const site = 'https://paulo-b.github.io';

// Sitemap <lastmod> for each published review, from its frontmatter `date`.
// The library page gets the newest review's date. Other pages have no reliable date, so they get none.
const reviewsDir = new URL(`${REVIEWS_DIR}/`, import.meta.url);
const lastmod = new Map();
for (const file of readdirSync(reviewsDir).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(new URL(file, reviewsDir), 'utf8');
  const date = text.match(/^date:\s*["']?([^"'\s]+)/m)?.[1];
  if (!date || /^draft:\s*true\s*$/m.test(text)) continue;
  lastmod.set(new URL(reviewPath(file.replace(/\.md$/, '')), site).href, new Date(date));
}
if (lastmod.size) lastmod.set(`${site}/game-reviews/`, new Date(Math.max(...lastmod.values())));

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The About page was merged into the homepage; keep old links working.
  redirects: { '/about': '/#about' },
  integrations: [
    sitemap({
      serialize(item) {
        const date = lastmod.get(item.url);
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
    }),
    // /sitemap.xml: the conventional path, identical to the plugin's sitemap-index.xml.
    // Must come after sitemap() so the index exists when this runs.
    {
      name: 'sitemap-xml-alias',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
  // Screenshots in review Markdown get several sizes (srcset), so phones download a smaller file.
  image: { layout: 'constrained' },
  markdown: { processor: satteri({ hastPlugins: externalLinks }) },
  vite: { plugins: [tailwindcss()] },
});
