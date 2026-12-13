# Paulo Bento's Site — CLAUDE.md

Astro + Tailwind CSS v4 static site with a 16-bit RPG look, deployed to GitHub Pages via GitHub Actions on push to `main`.
Original design spec (historical): `docs/superpowers/specs/2026-11-28-astro-16bit-redesign-design.md`.

## Directory Structure

| Path | Purpose |
|---|---|
| `astro.config.mjs` | Site URL, build format, Tailwind Vite plugin |
| `src/data/site.ts` | Site name, short name, theme colour, and `profile` (owner's name, role, location, social links; `bio` is the default meta description) |
| `src/data/nav.ts` | Main navigation items (Home/Reviews) used by every banner |
| `src/content/reviews/` | Game reviews (one `.md` per review; filename = URL slug) |
| `src/lib/paths.ts` | Reviews folder (`REVIEWS_DIR`) and review URL pattern (`reviewPath`), shared with `astro.config.mjs` |
| `src/content/about.md` | About text shown on the homepage (`#about`) |
| `src/content/cv/*.yaml` | Homepage lists: `skills`, `experience`, `certifications`, `education`, `languages` (shown in file order) |
| `src/content/credits.yaml` | `/credits/` page, grouped |
| `src/content/privacy/*.md` | `/privacy/` page, one window per file (`title`, `order` frontmatter) |
| `src/content.config.ts` | Schemas for every collection: reviews, CV lists, credits, privacy (build fails if a file doesn't match) |
| `src/lib/structured-data.ts` | JSON-LD helpers: the shared `Person` node (same `@id` on the homepage profile and review authors) and safe serialisation |
| `src/lib/collections.ts` | `getList()`: reads a YAML list collection in file order |
| `src/lib/markdown-external-links.mjs` | Markdown plugin: links to other sites open in a new tab |
| `src/assets/covers/` | Review cover images (optimised automatically at build) |
| `src/assets/pixel/` | Map image, window frames, cursor sprite |
| `src/assets/logos/` | Skill, company, certification and school logos used by `src/content/cv/` |
| `src/pages/` | Routes: `/`, `/game-reviews/`, `/game-reviews/<slug>/`, `/credits/`, `/privacy/`, `/rss.xml` (review feed), `/sitemap.xml` (copy of the generated `sitemap-index.xml`, made in astro.config.mjs), `/site.webmanifest` (built from `src/data/site.ts`), `404`; `/about/` redirects to `/#about` (astro.config.mjs) |
| `src/components/` | `Banner` (top window of every page; nav hangs as a tab on its top edge), `MenuList` (vertical/horizontal RPG menu), `Window`, `OverworldMap`, `StarRating`, `ReviewCatalogue`, `LatestReviews` (homepage "Load Game" window: newest 3 reviews), `SocialLinks` |
| `src/layouts/Base.astro` | `<head>`, footer (navigation lives in each page's banner) |
| `src/styles/global.css` | Design tokens (`@theme`), window frames, cursor, shared `.pixel-tab` / `.pixel-slot` / `.pixel-card`, prose styles |
| `public/` | Favicons, robots.txt, default link-preview image, IndexNow key (served as-is) |
| `scripts/compose-map.py` | Regenerates `src/assets/pixel/overworld-map.png` from `assets-src/tiny-overworld/` |
| `scripts/check-links.mjs` | Verifies internal links in `dist/` |
| `scripts/indexnow-changed.mjs` | Lists pages that changed versus the live site, for the IndexNow submission in the deploy workflow |

## How to Build Locally

```bash
npm install
npm run dev                          # http://localhost:4321 with hot reload
npm run build && npm run check:links # what CI runs
```

## Post Dates

For every new game review, set `date:` to **today at midnight UTC**: `YYYY-MM-DDT00:00:00Z`, using the UTC date (`date -u +%F`).
Reviews are sorted newest first by this date.

## How to Add a Game Review

1. Add the three images (see **Review images** below):
   - `src/assets/covers/game-slug.jpg`
   - `src/assets/heroes/game-slug.jpg`
   - `src/assets/game-logos/game-slug.png`
2. Create `src/content/reviews/game-slug.md`:

```markdown
---
title: "Game Title"
date: 2026-11-28T00:00:00Z
description: "One-line tagline shown in the library and on the review page."
image: "../../assets/covers/game-slug.jpg"
hero: "../../assets/heroes/game-slug.jpg"
logo: "../../assets/game-logos/game-slug.png"
rating: 8
---

Written review in Markdown.
```

`rating` is 1–10 in steps of 0.5. Add `draft: true` to hide a review. The disclaimer ("personal opinions, not professional reviews") is shown automatically on every review page.

The frontmatter also feeds, with no extra steps:
- the RSS feed `/rss.xml` (`src/pages/rss.xml.ts`): `title`, `description`, `rating`, `date`;
- the review's structured data (schema.org JSON-LD in `src/pages/game-reviews/[slug].astro`): a `Review`, which lets search engines show the rating in results, and a `BreadcrumbList` (Home › Game Reviews › `title`);
- the page's meta description, `"<title> review (<rating>/10): <description>"` (same file);
- the Open Graph `article` tags (`og:type` = `article`, `article:published_time` from `date`);
- the sitemap `<lastmod>` for the review and the library page, from `date` (`astro.config.mjs`);
- the link-preview image (`og:image`) used by search engines and social networks: a 1.91:1 crop of `hero` (1200×630, or 1200×620 for a 620px-tall Steam hero), generated at build time. It keeps about 60% of the hero's width and uses a smart crop (sharp `entropy`) that follows the most detailed area, so off-centre subjects are kept. Nothing to add by hand; after `npm run build`, open the `og:image` URL from `dist/game-reviews/<slug>/index.html` to check it.

Keep `title` as the game's exact name, since search engines use it as the reviewed game. Drafts are left out of both.
After deploying, check a new review with Google's Rich Results Test (https://search.google.com/test/rich-results).

### Review images

All three are required and checked at build time (`src/lib/reviews.ts`) — a wrong size or format fails the build with a clear message.

| Field | Used for | Requirement | Where to get it (Steam, replace `<appid>`) |
|---|---|---|---|
| `image` | Library catalogue card | ≥ 460px wide (616×353 ideal) | `https://cdn.cloudflare.steamstatic.com/steam/apps/<appid>/capsule_616x353.jpg` (fallback: `header.jpg`, 460×215) |
| `hero` | Full-width review header, and the link-preview image | ≥ 1600px wide, ~3.1:1 ratio, **no text** | `.../steam/apps/<appid>/library_hero.jpg` (1920×620) |
| `logo` | Game logo over the hero | Transparent PNG, ≥ 400px wide | `.../steam/apps/<appid>/logo.png` |

Find the app id with `https://store.steampowered.com/api/storesearch/?term=<game name>&cc=us` (the `id` field), or from the game's Steam store URL. Game art belongs to its publishers (noted on `/credits/`).

### Screenshots in the text (optional)

Own screenshots go in `src/assets/screenshots/<slug>/` and are placed in the text as a paragraph of their own; an italic line right below becomes the caption (styled in `global.css`, `.prose-pixel p:has(> img)`):

```markdown
![Alt text describing the screenshot](../../assets/screenshots/<slug>/01.jpg)
*Optional caption.*
```

Astro optimises them (WebP, lazy-loaded, several sizes via `image.layout: 'constrained'` in `astro.config.mjs`). Screenshots are as wide as the text column; use landscape images, with text between every two. Always write alt text.

### Links in the text

When editing or reviewing a review's text, check for these links and propose the missing ones (with the URLs found):
- the game's name → its Steam store page (or main store if not on Steam), at the first mention;
- the developer studio → the developer's own website (not the publisher's, not the game's site), at the first mention; if the review never names the game, link "this game" at its first mention;
- other relevant references a reader would check (demo, soundtrack, a source for a fact or quote).

Do **not** link other games mentioned in passing (comparisons like "like Omori"), don't link prices, and don't link the same target twice.

## How to Update Professional Info

Edit the YAML lists in `src/content/cv/` (skills, experience, certifications, education, languages); items show in file order. Each list has a schema in `src/content.config.ts`, so `npm run build` catches missing fields, bad URLs and missing logo files.
Put new logos in `src/assets/logos/` and reference them from the YAML as `../../assets/logos/<file>`.
Name, role, location, social links and bio are in `src/data/site.ts` (`profile`).

## Overworld Map

The homepage map is a pre-rendered PNG. To change it, edit `scripts/compose-map.py` and run `python3 scripts/compose-map.py` (needs Pillow).
If a building moves, update the label `x`/`y` percentages in `src/pages/index.astro` (`locations`).

## Reuse

Build new pages from the existing pieces instead of copying markup: `Banner` for the page header, `Window` for panels, `MenuList` for any menu, and the `.pixel-*` classes (tab bars, icon slots, cards). Small UI pieces should come from the same pixel-art pack as the windows, not flat CSS boxes.

## Credits

Always credit third-party assets (art, fonts, icons) in `src/content/credits.yaml` (shown on `/credits/`), even when the license is CC0.

## Privacy

The `/privacy/` page (sections in `src/content/privacy/*.md`) describes everything the site loads from third parties (currently only GoatCounter). If you add a third-party script, font, embed or tracker, update those files too. The contact links in `questions.md` repeat the social links from `src/data/site.ts`; update both if they change.

## Deployment

Push to `main`. `.github/workflows/deploy.yml` builds with `withastro/action` (type check, schema check, link check) and deploys to GitHub Pages.
If the built `rss.xml` differs from the live one, the deploy then pings the WebSub hub named in the feed (`https://pubsubhubbub.appspot.com/`), so feed readers and search engines hear about new reviews at once. If the hub URL changes, update it in both `src/pages/rss.xml.ts` and the workflow.
It also submits new, changed and removed pages to IndexNow (Bing, Yandex, Seznam and others): `scripts/indexnow-changed.mjs` compares the built pages with the live site, and the deploy job posts that list to `api.indexnow.org`. The key is `public/<key>.txt` (a random string, public by design); to replace it, delete that file and add a new one named after its content. Submissions show in Bing Webmaster Tools → IndexNow.
GitHub repo setting **Pages → Source** must be **GitHub Actions**.
