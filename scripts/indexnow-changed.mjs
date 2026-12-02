// Lists the pages IndexNow should hear about after a deploy: pages whose newly built HTML differs from
// the live site (new or changed), plus pages that were in the live sitemap but are gone from the new one
// (deleted). Comparing against the live site means only real changes are submitted.
//
// Usage (after `npm run build`): node scripts/indexnow-changed.mjs
// Prints the IndexNow key and a JSON array of URLs. In GitHub Actions it also writes them to
// $GITHUB_OUTPUT as `key` and `urls`.
import { readdir, readFile, appendFile } from 'node:fs/promises';

const SITE = 'https://paulo-b.github.io';
const DIST = new URL('../dist/', import.meta.url);
const PUBLIC = new URL('../public/', import.meta.url);

/** The IndexNow key is the .txt file in public/ whose content is its own name. */
async function findKey() {
  for (const name of await readdir(PUBLIC)) {
    if (!name.endsWith('.txt')) continue;
    const content = (await readFile(new URL(name, PUBLIC), 'utf8')).trim();
    if (content === name.slice(0, -4)) return content;
  }
  throw new Error('No IndexNow key file found in public/ (a <key>.txt file containing <key>).');
}

/** All <loc> URLs from a sitemap index and the sitemaps it lists. `read` loads a sitemap by URL. */
async function sitemapUrls(read) {
  const index = await read(`${SITE}/sitemap-index.xml`);
  const urls = [];
  for (const sitemap of locs(index)) urls.push(...locs(await read(sitemap)));
  return urls;
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

/** Built file for a site URL: /game-reviews/x/ -> dist/game-reviews/x/index.html */
const builtPath = (url) => new URL(`.${new URL(url).pathname.replace(/\/?$/, '/')}index.html`, DIST);

async function live(url) {
  const res = await fetch(url, { redirect: 'manual' });
  return res.ok ? res.text() : null;
}

/**
 * Built assets have a content hash in their file name (/_astro/index.Ab12Cd34.css,
 * /_astro/control.DBZHfB_B_1xjhbq.jpeg). A style change gives the shared stylesheet a new hash, which
 * would make every page look changed. Dropping the hashes means only changes to a page itself count.
 */
const withoutAssetHashes = (html) =>
  html.replace(/(\/_astro\/[^"'\s/]+?)\.[A-Za-z0-9_-]{8}[^"'\s/.]*\.([a-z0-9]+)/gi, '$1.$2');

const key = await findKey();
const built = await sitemapUrls((url) => readFile(new URL(`.${new URL(url).pathname}`, DIST), 'utf8'));
const published = await sitemapUrls(async (url) => (await live(url)) ?? '').catch(() => []);

const changed = [];
for (const url of built) {
  const [now, before] = await Promise.all([readFile(builtPath(url), 'utf8'), live(url)]);
  if (before === null || withoutAssetHashes(now) !== withoutAssetHashes(before)) changed.push(url);
}
const removed = published.filter((url) => !built.includes(url));
const urls = [...changed, ...removed];

console.log(`IndexNow key: ${key}`);
console.log(`Changed or new: ${changed.length}, removed: ${removed.length}`);
for (const url of urls) console.log(`  ${url}`);

if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `key=${key}\nurls=${JSON.stringify(urls)}\n`);
}
