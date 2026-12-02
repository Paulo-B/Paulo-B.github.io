# Astro 16-bit Redesign Implementation Plan

> **Initial plan, kept for history.** This is the plan written on 2026-11-28, before the migration was built.
> The site changed a lot during review and afterwards, so this is **not** a description of the current site.
> For how the site works today, see `README.md`, `CLAUDE.md` and the code.
>
> Status markers (added afterwards, checked against the code on 2026-12-02):
> - `[x]` done as planned (a **Changed:** note follows when it was done differently);
> - `[ ] ~~struck out~~` not done, dropped or replaced; the **Changed:** note says what happened instead.

**Goal:** Replace the Hugo site with an Astro + Tailwind v4 static site with a 16-bit RPG look (overworld map homepage, RPG windows, library-catalogue reviews), per `docs/superpowers/specs/2026-11-28-astro-16bit-redesign-design.md`.

**Architecture:** Static Astro site at repo root. Content collections (zod-validated) for reviews and profile data. Small set of presentational components (Window, MenuList, OverworldMap, StarRating, ReviewCatalogue). Pixel art from CC0 packs, map pre-composed by a Pillow script. Deployed by GitHub Actions to Pages.

**Tech Stack:** Astro (stable), Tailwind CSS v4 (`@tailwindcss/vite`), Fontsource (Pixelify Sans, Atkinson Hyperlegible), astro:assets, Python 3 + Pillow (map script only).

**Verification model:** This is a static content site; "tests" are build-time checks: `astro check` (types), zod schemas (content), `astro build` success, a link-check script over `dist/`, and a visual check at desktop/phone widths.

---

### Task 1: Remove Hugo, scaffold Astro

**Files:** delete `hugo.toml`, `layouts/`, `themes/` submodules + `.gitmodules`, `public/`, `resources/`, `assets/`, `go.mod`, `go.sum`, `.hugo_build.lock`, `vercel.json`, `yarn.lock`, `package.json` (Hugo), `static/css/`, `static/stickers/`, `content/blog/`, `content/portfolio/`, `content/game-reviews/example-review.md`. Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/pages/index.astro` (placeholder).

- [x] `git rm` the Hugo files and submodules (`git submodule deinit -f themes/...; git rm -f themes/...`).
- [x] `npm create astro@latest` equivalent: install `astro`, `@astrojs/check`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@fontsource/pixelify-sans`, `@fontsource/atkinson-hyperlegible`.
  **Changed:** Atkinson Hyperlegible was later replaced by Literata (`@fontsource-variable/literata`) for body text. `@astrojs/rss` and `@astrojs/sitemap` were added later.
- [x] `astro.config.mjs`: `site: 'https://paulo-b.github.io'`, `trailingSlash: 'ignore'`, `build.format: 'directory'`, `vite.plugins: [tailwindcss()]`.
  **Changed:** later also got the `/about` → `/#about` redirect, the sitemap integration and sitemap `<lastmod>` dates.
- [x] `.gitignore`: `node_modules/ dist/ .astro/ .superpowers/`.
- [x] Run `npm run build` → expect success with 1 page. Commit `chore: replace Hugo with Astro scaffold`.
  **Changed:** the whole migration landed as a single commit (`feat: change to Astro`), not one commit per task.

### Task 2: Content + data migration

**Files:** move `content/game-reviews/*.md` → `src/content/reviews/`; covers `static/images/game-reviews/*` → `src/assets/covers/`; `static/images/about/profile.jpg` → `src/assets/profile.jpg`; `content/about/_index.md` → `src/content/about.md`; `data/homepage.yml` → `src/data/profile.yml`; favicons + manifest + needed logos `static/*` → `public/`. Create `src/content.config.ts`.

**Changed:** `profile.jpg` is no longer used (the About page with the photo was dropped, see Task 7). `profile.yml` became the typed `src/data/profile.ts`.

- [x] Rewrite each review's `image:` to `../../assets/covers/<file>`.
  **Changed:** reviews now also have `hero:` (`src/assets/heroes/`) and `logo:` (`src/assets/game-logos/`) images.
- [x] Schemas: reviews `{title, date: z.coerce.date(), description, image: image(), rating: z.number().min(1).max(10).multipleOf(0.5), draft: z.boolean().default(false)}`.
  **Changed:** `hero` and `logo` were added; image sizes and formats are checked at build time in `src/lib/reviews.ts`.
- [x] profile.yml trimmed to `name, role, location, social{linkedin,github}, bio, skills[], experience[], certifications[], education[]`; skill logos downloaded locally into `public/logos/`.
  **Changed:** it is `src/data/profile.ts` (TypeScript, checked by `astro check`) instead of YAML. Experience is grouped by employer with several roles each, and `languages` was added.
- [x] Verify: deliberately set a rating to `11` → `npm run build` fails; revert → passes. Commit.

### Task 3: Pixel assets + map

**Files:** `assets-src/tiny-overworld/{overworld.png,public-license.txt}`, `scripts/compose-map.py`, `src/assets/pixel/{overworld-map.png,frame-ornate.png,frame-plain.png,cursor.png}`.

**Changed:** more pixel assets were added later: `header-bar.png` (from `assets-src/mana-soul-gui/`), `slot.png`, `sea-tile.png`, `map-water.png`.

- [x] Script composes two-island map (352×200): walled town, tower, arena, library building, mountains, trees; outputs PNG.
  **Changed:** the map is 352×172.
- [x] Run `python3 scripts/compose-map.py`, view output, adjust until no building overlaps a cliff. Commit.

### Task 4: Design system + layout

**Files:** `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Window.astro`, `src/components/MenuList.astro`, `src/components/SocialLinks.astro`.

**Changed:** a `Banner` component (`src/components/Banner.astro`) was added as the top window of every page, and `src/data/nav.ts` holds the nav items.

- [x] Tokens (`@theme`): colors sea/gold/plum/text, fonts pixel/body. `.window` 9-slice via `border-image` (ornate 24px, plain 18px), `image-rendering: pixelated`.
  **Changed:** body font is Literata. Shared `.pixel-tab`, `.pixel-slot` and `.pixel-card` classes were added.
- [x] Base: head meta, favicons, footer (© year · Credits).
  **Changed:** the footer also links Privacy and RSS. The head later got canonical, Open Graph, structured data, the RSS link and GoatCounter.
- [ ] ~~Base: top nav (Home/About/Reviews, cursor on current).~~
  **Changed:** there is no nav in `Base`. The nav hangs as a tab on the top edge of each page's `Banner`, and has only Home and Reviews (About is part of the homepage).
- [x] Build passes. Commit.

### Task 5: Homepage

**Files:** `src/pages/index.astro`, `src/components/OverworldMap.astro`.

- [x] Title window, map with % positioned labels (hidden < md), MenuList below map (shown < md), section windows `#about #skills #experience #certifications #education`.
  **Changed:** the title window is the `Banner`. Labels and the menu switch at the `lg` breakpoint, not `md`. `#about` holds the full About text (merged from the old About page) next to new Languages and Education windows. Certifications are titled "Achievements".
- [x] Build + visual check desktop/phone. Commit.

### Task 6: Reviews

**Files:** `src/components/StarRating.astro`, `src/components/ReviewCatalogue.astro`, `src/pages/game-reviews/index.astro`, `src/pages/game-reviews/[slug].astro`.

**Changed:** `src/components/ReviewPager.astro` (newer/older review links) and `src/pages/rss.xml.ts` (review feed) were added later.

- [x] Catalogue: list of links + detail panels (one per review, newest visible by default, others `hidden`); inline script swaps on hover/focus/arrow keys.
- [x] Review page: header window, prose body, back link.
  **Changed:** the header is a full-width hero image with the game logo over it, instead of a window with the cover. There is a back link at the top and bottom, a newer/older pager, structured data and a cropped link-preview image.
- [ ] ~~Review page: disclaimer as a separate dialogue box.~~
  **Changed:** the disclaimer is a short "▼" line at the top of the review body window.
- [x] Build + visual check. Commit.

### Task 7: About, Credits, 404

**Files:** `src/pages/about.astro`, `src/pages/credits.astro`, `src/pages/404.astro`.

- [ ] ~~`src/pages/about.astro`.~~
  **Changed:** the About page was merged into the homepage (`#about`); `/about/` redirects to `/#about` (`astro.config.mjs`).
- [x] `src/pages/credits.astro` and `src/pages/404.astro`. Build passes. Commit.
  **Changed:** `src/pages/privacy.astro` was added later.

### Task 8: Deploy + docs + verification

**Files:** `.github/workflows/deploy.yml` (replaces `hugo.yaml`), `scripts/check-links.mjs`, `README.md`, `CLAUDE.md`.

- [x] Workflow: checkout → `withastro/action` → `actions/deploy-pages`.
  **Changed:** it also builds pull requests (checks only, no deploy), pings the WebSub hub when the RSS feed changes, and submits changed pages to IndexNow (`scripts/indexnow-changed.mjs`).
- [x] `check-links.mjs`: every internal `href`/`src` in `dist/**/*.html` resolves to a file in `dist/`. Wire as `npm run check:links`.
- [x] `npm run build && npm run check:links` pass; screenshot homepage, library, one review at 1280px and 390px.
- [x] Update README + CLAUDE.md. Commit.
