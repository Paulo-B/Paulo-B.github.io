// Verifies that every internal href/src in the built site (dist/) points at a file that exists.
// Usage: npm run build && npm run check:links
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html')) yield p;
  }
}

async function exists(p) {
  try {
    const s = await stat(p);
    return s.isFile() || (s.isDirectory() && (await stat(join(p, 'index.html')).then(() => true, () => false)));
  } catch {
    return false;
  }
}

const attr = /\s(?:href|src)="([^"]+)"|\ssrcset="([^"]+)"/g;
let broken = 0;
let checked = 0;

for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  const urls = [];
  for (const m of html.matchAll(attr)) {
    if (m[1]) urls.push(m[1]);
    if (m[2]) urls.push(...m[2].split(',').map((s) => s.trim().split(/\s+/)[0]));
  }
  for (const raw of urls) {
    if (!raw.startsWith('/') || raw.startsWith('//')) continue; // external, anchors, data URIs
    const path = decodeURI(raw.split('#')[0].split('?')[0]);
    checked++;
    if (!(await exists(join(DIST, path)))) {
      broken++;
      console.error(`✗ ${relative(DIST, file)} → ${raw}`);
    }
  }
}

console.log(`${checked} internal links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
