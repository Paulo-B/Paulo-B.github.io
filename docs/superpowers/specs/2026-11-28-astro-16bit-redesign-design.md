# Astro + Tailwind 16-bit Redesign — Design

> **Initial design, kept for history.** This is the design agreed on 2026-11-28, before the migration was built.
> The site changed a lot during review and afterwards, so the sections below are **not** a description of the
> current site. For how the site works today, see `README.md`, `CLAUDE.md` and the code.
> The main differences are listed in **What changed since** below; the rest of the document is left as written.

## What changed since

Checked against the code on 2026-12-02.

- **About:** no separate About page or profile photo. The About text is on the homepage (`#about`), next to new
  Languages and Education windows; `/about/` redirects to `/#about`.
- **Navigation:** not in `Base.astro`. Every page starts with a `Banner` window, and the nav (Home, Reviews) hangs
  as a tab on its top edge. Items live in `src/data/nav.ts`.
- **Fonts:** body text is Literata, not Atkinson Hyperlegible. Pixelify Sans is unchanged.
- **Profile data:** `src/data/profile.ts` (typed TypeScript), not `profile.yml`. Experience is grouped by
  employer, with several roles each; `languages` was added. Certifications are titled "Achievements".
- **Map:** 352×172, not 352×200. Labels and the mobile menu switch at the `lg` breakpoint, not `md`.
- **Reviews:** each review also has a `hero` image (full-width header) and a transparent `logo` shown over it,
  replacing the cover in the header. Image sizes and formats are checked at build time (`src/lib/reviews.ts`).
  The disclaimer is one "▼" line at the top of the body, not a separate dialogue box. Review pages have
  newer/older links (`ReviewPager`) and a back link at the top and bottom.
- **New pages:** `/privacy/` and the review feed `/rss.xml`. The footer links Credits, Privacy and RSS.
- **Search and sharing:** sitemap with `<lastmod>` dates, canonical URLs, Open Graph tags, schema.org `WebSite`
  and `Review` structured data, descriptive meta descriptions, and a link-preview image cropped from each
  review's hero.
- **Analytics:** GoatCounter was added (listed as out of scope below).
- **Deploy:** the workflow also builds pull requests (checks only), runs the link check, pings the WebSub hub
  when the RSS feed changes, and submits changed pages to IndexNow.

**Date:** 2026-11-28
**Branch:** `redesign/astro`
**Status:** Approved direction; user will request changes after seeing the built result.

## Goal

Replace the Hugo + `hugo-developer-portfolio` site with an Astro + Tailwind site that has a distinctive
16-bit (SNES-era) RPG look: an overworld-map homepage and RPG-menu-style windows, while keeping content
readable and existing URLs working. Hosted on GitHub Pages as before.

## Decisions (from brainstorming)

| Topic | Decision |
|---|---|
| Scope | Homepage, About, Game Reviews only. Drop blog, portfolio placeholder, `example-review.md`, `static/stickers/`. |
| Visual direction | 16-bit RPG: overworld map homepage + RPG menu windows |
| Map art | Tiny Overworld by ansimuz (CC0), composed into one static map image |
| Window art | Tiny RPG Mana Soul GUI by tiopalada (CC0): frame A (ornate purple/gold) for headers/important windows, frame B (dark plum) for body panels; horizontal cursor A as pointer |
| Mobile homepage | Map shown scaled down as an image + RPG menu window below for navigation |
| Information architecture | One scrolling homepage (map on top, section windows below); map labels jump to sections |
| Map mapping | Walled town → About, Tower → Skills, Arena → Experience, Library building → Game Reviews |
| Reviews index | "Library catalogue": item list (title + rating) + detail window (cover, stars, tagline, read link) |
| Migration approach | Replace Hugo in place on branch `redesign/astro`; merge to `main` to go live |
| Credits | Every third-party asset (art packs, fonts, icons) credited on `/credits/` and linked from footer, even when CC0 |

## Architecture

- **Astro** (current stable), fully static output, `site: "https://paulo-b.github.io"`.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Design tokens in a single `src/styles/global.css` (`@theme`).
- **Fonts**, self-hosted via Fontsource (no runtime Google Fonts): **Pixelify Sans** (OFL) for headings/UI/labels,
  **Atkinson Hyperlegible** (OFL) for body text (long reviews must be comfortable to read).
- Dark theme only (the art is designed for it). Background: deep sea blue `#1e445e`-ish taken from the map's water,
  text `#f4eefc`, accent gold `#f0c060`, secondary gold `#ffd88a`, panel plum from frame B.
- Pixel art always rendered with `image-rendering: pixelated` and integer-ish scaling.
- Minimal JS: one small inline script for the catalogue's list→detail switching. Everything works without JS.

### Project layout

```
src/
  content.config.ts            collections + zod schemas
  content/reviews/*.md         migrated reviews (same filenames → same slugs)
  data/profile.yml             ported from data/homepage.yml (bio, social, skills, experience, certs, education)
  pages/
    index.astro                map homepage
    about.astro                long bio + photo
    credits.astro              asset credits
    game-reviews/index.astro   library catalogue
    game-reviews/[slug].astro  review page
    404.astro
  layouts/Base.astro           <head>, top nav, footer
  components/
    Window.astro               9-slice framed panel (variant: "ornate" | "plain"), optional title
    MenuList.astro             RPG menu list with cursor on hover/focus
    OverworldMap.astro         map image + positioned clickable labels
    StarRating.astro           10-star rating incl. half star + numeric
    ReviewCatalogue.astro      list + detail windows
    SocialLinks.astro
  assets/
    covers/                    review cover images (optimised by astro:assets)
    pixel/                     overworld-map.png, frame-ornate.png, frame-plain.png, cursor.png
    profile.jpg
public/                        favicons, site.webmanifest, skill logos (svg)
scripts/compose-map.py         regenerates src/assets/pixel/overworld-map.png from the tileset
assets-src/tiny-overworld/     original overworld.png tileset + licence (source for the script)
```

### Content model

`reviews` collection (glob loader, `src/content/reviews/**/*.md`):

| Field | Type | Notes |
|---|---|---|
| title | string | required |
| date | date | required; midnight UTC convention kept |
| description | string | required; tagline |
| image | `image()` | required; relative path e.g. `../../assets/covers/control.jpg` |
| rating | number 1–10, multiple of 0.5 | required |
| draft | boolean | optional, default false; drafts excluded from build |

Profile data (`src/data/profile.yml`) is loaded with a typed `file()` loader collection `profile` (or imported
directly and typed); fields mirror the old `homepage.yml` minus unused/empty ones (twitter, gitlab, etc.,
portfolio). Build fails on schema violations.

### URLs (preserved)

`/`, `/about/`, `/game-reviews/`, `/game-reviews/<slug>/`. New: `/credits/`. Trailing-slash directory format
(matches Hugo output).

## Pages

### Homepage `/`
1. Title window (ornate): "PAULO BENTO" + "DevOps Engineer", social icons (LinkedIn, GitHub).
2. Map window: composed Tiny Overworld map; four labels with the cursor sprite:
   About (walled town) → `#about`, Skills (tower) → `#skills`, Experience (arena) → `#experience`,
   Game Reviews (library) → `/game-reviews/`. Labels are positioned in % so they scale with the map.
3. Below `md` breakpoint: labels hidden; a MenuList window below the map provides the same four links.
4. Section windows (plain): Bio (+ "Find out more" → `/about/`), Skills grid (logo, name, description),
   Experience as a quest log (newest first), Certifications as "achievements" (badge links to Credly),
   Education.

### About `/about/`
One ornate window with heading, profile photo and the bio text from `content/about/_index.md`.

### Library `/game-reviews/`
- Ornate header "LIBRARY CATALOGUE" + the section's description.
- Left: list window, reviews newest first, each item = link (title + numeric rating).
- Right: detail window (cover, title, StarRating, tagline, "▸ Read review").
- With JS: hover/focus on an item updates the detail window and moves the cursor; arrow keys move selection;
  Enter follows the link. Without JS: items are plain links; detail shows the newest review.
- Mobile: list stacked above detail.

### Review `/game-reviews/<slug>/`
- Header window (ornate): cover, title, date ("Sep 09, 2026" style), StarRating + "8.5/10", tagline.
- Disclaimer as a dialogue box: "▼ These are personal opinions and not professional reviews. Take them with a
  grain of salt."
- Body in a plain window, Atkinson Hyperlegible, ~70ch measure, styled headings/lists/links.
- Footer link "◂ Back to the library".

### Credits `/credits/`
Lists: Tiny Overworld (ansimuz, CC0, link), Tiny RPG Mana Soul GUI (Gabriel "tiopalada" Lima, CC0, link),
Pixelify Sans and Atkinson Hyperlegible (OFL), skill logos sources, Astro/Tailwind.

### Global
- Top nav (menu-window style): Home, About, Reviews; current page marked with the cursor.
- Footer: "© <year> Paulo Bento · Credits".
- Favicons and `site.webmanifest` carried over unchanged.

## Overworld map

- Generated by `scripts/compose-map.py` (Pillow) from `assets-src/tiny-overworld/overworld.png`, output
  `src/assets/pixel/overworld-map.png` at 1x (352×200). Committed output; the script is for future edits.
- Layout as in the approved sketch (two islands), with the domed hall replaced by a library-looking building,
  buildings kept off the cliff edges.
- Displayed scaled with CSS (`width: 100%`, pixelated); label coordinates stored next to the component.

## Build, deploy, verification

- Scripts: `npm run dev`, `npm run build` (`astro check && astro build`), `npm run preview`.
- GitHub Actions: replace `.github/workflows/hugo.yaml` with an Astro Pages workflow
  (`withastro/action` → `actions/deploy-pages`). Triggers on push to `main` + manual dispatch.
- Remove `vercel.json`, Hugo `package.json`/`yarn.lock`, `go.mod`/`go.sum`, `.gitmodules` + theme submodules,
  `resources/`, `assets/jsconfig.json`, `.hugo_build.lock`, `public/` build output, `static/css/custom.css`.
- `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `.superpowers/`.
- Verification before handing back: `npm run build` passes (type + schema checks), all pages render in
  `npm run preview`, internal links resolve (all `href="/..."` targets exist in `dist/`), visual check of
  homepage, library and one review at desktop and phone widths.
- Docs: rewrite `README.md` and update `CLAUDE.md` (structure, how to add a review, build/deploy).

## Out of scope

Blog, projects page, light mode, comments, analytics, search, animated map/sprites. All can be added later.
