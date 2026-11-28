# Astro 16-bit Redesign Implementation Plan

> **Historical document.** This is the original plan for the Astro migration (2026-11-28). The site
> evolved a lot during review afterwards (About merged into the homepage, nav tab, hero review pages,
> Literata, etc.). For how the site works today, see `README.md` and the code itself.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Hugo site with an Astro + Tailwind v4 static site with a 16-bit RPG look (overworld map homepage, RPG windows, library-catalogue reviews), per `docs/superpowers/specs/2026-11-28-astro-16bit-redesign-design.md`.

**Architecture:** Static Astro site at repo root. Content collections (zod-validated) for reviews and profile data. Small set of presentational components (Window, MenuList, OverworldMap, StarRating, ReviewCatalogue). Pixel art from CC0 packs, map pre-composed by a Pillow script. Deployed by GitHub Actions to Pages.

**Tech Stack:** Astro (stable), Tailwind CSS v4 (`@tailwindcss/vite`), Fontsource (Pixelify Sans, Atkinson Hyperlegible), astro:assets, Python 3 + Pillow (map script only).

**Verification model:** This is a static content site; "tests" are build-time checks: `astro check` (types), zod schemas (content), `astro build` success, a link-check script over `dist/`, and a visual check at desktop/phone widths.

---

### Task 1: Remove Hugo, scaffold Astro

**Files:** delete `hugo.toml`, `layouts/`, `themes/` submodules + `.gitmodules`, `public/`, `resources/`, `assets/`, `go.mod`, `go.sum`, `.hugo_build.lock`, `vercel.json`, `yarn.lock`, `package.json` (Hugo), `static/css/`, `static/stickers/`, `content/blog/`, `content/portfolio/`, `content/game-reviews/example-review.md`. Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/pages/index.astro` (placeholder).

- [ ] `git rm` the Hugo files and submodules (`git submodule deinit -f themes/...; git rm -f themes/...`).
- [ ] `npm create astro@latest` equivalent: install `astro`, `@astrojs/check`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@fontsource/pixelify-sans`, `@fontsource/atkinson-hyperlegible`.
- [ ] `astro.config.mjs`: `site: 'https://paulo-b.github.io'`, `trailingSlash: 'ignore'`, `build.format: 'directory'`, `vite.plugins: [tailwindcss()]`.
- [ ] `.gitignore`: `node_modules/ dist/ .astro/ .superpowers/`.
- [ ] Run `npm run build` → expect success with 1 page. Commit `chore: replace Hugo with Astro scaffold`.

### Task 2: Content + data migration

**Files:** move `content/game-reviews/*.md` → `src/content/reviews/`; covers `static/images/game-reviews/*` → `src/assets/covers/`; `static/images/about/profile.jpg` → `src/assets/profile.jpg`; `content/about/_index.md` → `src/content/about.md`; `data/homepage.yml` → `src/data/profile.yml`; favicons + manifest + needed logos `static/*` → `public/`. Create `src/content.config.ts`.

- [ ] Rewrite each review's `image:` to `../../assets/covers/<file>`.
- [ ] Schemas: reviews `{title, date: z.coerce.date(), description, image: image(), rating: z.number().min(1).max(10).multipleOf(0.5), draft: z.boolean().default(false)}`.
- [ ] profile.yml trimmed to `name, role, location, social{linkedin,github}, bio, skills[], experience[], certifications[], education[]`; skill logos downloaded locally into `public/logos/`.
- [ ] Verify: deliberately set a rating to `11` → `npm run build` fails; revert → passes. Commit.

### Task 3: Pixel assets + map

**Files:** `assets-src/tiny-overworld/{overworld.png,public-license.txt}`, `scripts/compose-map.py`, `src/assets/pixel/{overworld-map.png,frame-ornate.png,frame-plain.png,cursor.png}`.

- [ ] Script composes two-island map (352×200): walled town, tower, arena, library building, mountains, trees; outputs PNG.
- [ ] Run `python3 scripts/compose-map.py`, view output, adjust until no building overlaps a cliff. Commit.

### Task 4: Design system + layout

**Files:** `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Window.astro`, `src/components/MenuList.astro`, `src/components/SocialLinks.astro`.

- [ ] Tokens (`@theme`): colors sea/gold/plum/text, fonts pixel/body. `.window` 9-slice via `border-image` (ornate 24px, plain 18px), `image-rendering: pixelated`.
- [ ] Base: head meta, favicons, top nav (Home/About/Reviews, cursor on current), footer (© year · Credits).
- [ ] Build passes. Commit.

### Task 5: Homepage

**Files:** `src/pages/index.astro`, `src/components/OverworldMap.astro`.

- [ ] Title window, map with % positioned labels (hidden < md), MenuList below map (shown < md), section windows `#about #skills #experience #certifications #education`.
- [ ] Build + visual check desktop/phone. Commit.

### Task 6: Reviews

**Files:** `src/components/StarRating.astro`, `src/components/ReviewCatalogue.astro`, `src/pages/game-reviews/index.astro`, `src/pages/game-reviews/[slug].astro`.

- [ ] Catalogue: list of links + detail panels (one per review, newest visible by default, others `hidden`); inline script swaps on hover/focus/arrow keys.
- [ ] Review page: header window, disclaimer dialogue, prose body, back link.
- [ ] Build + visual check. Commit.

### Task 7: About, Credits, 404

**Files:** `src/pages/about.astro`, `src/pages/credits.astro`, `src/pages/404.astro`.

- [ ] Build passes. Commit.

### Task 8: Deploy + docs + verification

**Files:** `.github/workflows/deploy.yml` (replaces `hugo.yaml`), `scripts/check-links.mjs`, `README.md`, `CLAUDE.md`.

- [ ] Workflow: checkout → `withastro/action` → `actions/deploy-pages`.
- [ ] `check-links.mjs`: every internal `href`/`src` in `dist/**/*.html` resolves to a file in `dist/`. Wire as `npm run check:links`.
- [ ] `npm run build && npm run check:links` pass; screenshot homepage, library, one review at 1280px and 390px.
- [ ] Update README + CLAUDE.md. Commit.
