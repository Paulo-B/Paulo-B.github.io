# Paulo Bento's Lair

Personal site of Paulo Bento, DevOps Engineer — https://paulo-b.github.io

A 16-bit RPG-styled static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com):
an overworld-map homepage, RPG menu windows, and a "library" of personal game reviews.

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # type check + content schema check + build into dist/
npm run check:links  # after a build: verify every internal link resolves
npm run preview      # serve dist/
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Credits

Pixel art: [Tiny Overworld](https://ansimuz.itch.io/tiny-overworld) by ansimuz (CC0) and
[Tiny RPG – Mana Soul GUI](https://tiopalada.itch.io/tiny-rpg-mana-soul-gui) by Gabriel "tiopalada" Lima (CC0).
Fonts: Pixelify Sans and Atkinson Hyperlegible (SIL OFL 1.1). Full list on the site's `/credits/` page.
