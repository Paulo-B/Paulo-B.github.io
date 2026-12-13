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

Generated assets (re-run after changing what they depict):

```bash
python3 scripts/compose-map.py              # homepage world map, its water tile, page sea tile
python3 scripts/make-favicon.py             # favicons
npm run build && scripts/make-og-image.sh   # homepage link-preview image (needs Chrome)
```

## Where things live

- **Text and lists you edit** are in `src/content/`: reviews, the About text, the CV lists (`cv/*.yaml`),
  credits (`credits.yaml`) and the privacy page sections (`privacy/*.md`). Each has a schema in
  `src/content.config.ts`, so `npm run build` fails with a clear message on a missing field or file.
- **Site settings** are in `src/data/`: the site name and owner details (`site.ts`) and the navigation (`nav.ts`).
- **Pages** (`src/pages/`) and **components** (`src/components/`) only decide how things look.

## Adding a game review

Each review is `src/content/reviews/<game-slug>.md` plus three images. The build fails with a clear
message if an image doesn't meet these requirements (checked in `src/lib/reviews.ts`):

| Frontmatter | File | Requirement | Steam source (`<appid>` from the store URL) |
|---|---|---|---|
| `image` | `src/assets/covers/<slug>.jpg` | ≥ 460px wide (616×353 ideal) | `https://cdn.cloudflare.steamstatic.com/steam/apps/<appid>/capsule_616x353.jpg` (or `header.jpg`) |
| `hero` | `src/assets/heroes/<slug>.jpg` | ≥ 1600px wide, ~3.1:1, no text | `.../steam/apps/<appid>/library_hero.jpg` (1920×620) |
| `logo` | `src/assets/game-logos/<slug>.png` | transparent PNG, ≥ 400px wide | `.../steam/apps/<appid>/logo.png` |

The `hero` image is also cropped automatically to the 1.91:1 preview shape (about 1200×630) for link previews
in search results and social networks. The crop is "smart" (sharp `entropy`): it follows the most detailed part
of the image, so subjects that sit off-centre are kept.

Each published review is added automatically to the RSS feed (`/rss.xml`) and gets schema.org `Review`
structured data (title, rating, date, author) so search engines can show its rating. Both come from the
frontmatter; drafts are left out.

### Screenshots (optional)

Put your own screenshots in `src/assets/screenshots/<slug>/` and add each one where it belongs in the text,
as a paragraph of its own. An italic line right below it becomes its caption:

```markdown
![What the screenshot shows, for screen readers](../../assets/screenshots/<slug>/01.jpg)
*Optional caption.*
```

They are converted to WebP in several sizes (phones download a smaller one) and lazy-loaded, and shown as wide
as the text in a gold frame. Use landscape screenshots; never put two screenshots one right after the other.

### Links in the text

Link, the first time each one is mentioned:

- the game's name → its Steam store page (or its main store if it is not on Steam);
- the developer studio → its own website (if the review never names the game, link "this game" instead);
- anything else a reader would want to check: a demo, the soundtrack, a source for a fact or quote.

Link each page only once (the price is not linked; the game's name already leads to the store page).
Use the developer's own website, not the publisher's or the game's. Do not link other games that are only
mentioned in passing (comparisons such as "like Omori").
Links to other sites open in a new tab automatically.

## Credits

Pixel art: [Tiny Overworld](https://ansimuz.itch.io/tiny-overworld) by ansimuz (CC0) and
[Tiny RPG – Mana Soul GUI](https://tiopalada.itch.io/tiny-rpg-mana-soul-gui) by Gabriel "tiopalada" Lima (CC0).
Fonts: Pixelify Sans and Literata (SIL OFL 1.1). Full list on the site's `/credits/` page.
