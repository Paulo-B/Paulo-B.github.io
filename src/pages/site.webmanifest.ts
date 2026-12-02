// Web app manifest (used when the site is added to a phone's home screen), built from src/data/site.ts.
import { site } from '../data/site';

export function GET() {
  const manifest = {
    name: site.name,
    short_name: site.shortName,
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    theme_color: site.themeColor,
    background_color: site.themeColor,
    display: 'standalone',
  };
  return new Response(JSON.stringify(manifest, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
}
