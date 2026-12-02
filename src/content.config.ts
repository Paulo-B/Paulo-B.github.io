import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import { REVIEWS_DIR } from './lib/paths';

/**
 * Loads a YAML file holding a plain list. Astro needs an `id` on every entry and doesn't promise to keep
 * the file's order, so each item gets its position as both: `id` "1", "2"… and `order` 1, 2…
 * (read the list back with getList() from src/lib/collections.ts, which sorts by `order`).
 */
function yamlList(path: string) {
  return file(path, {
    parser: (text) => {
      const items: unknown = parseYaml(text);
      if (!Array.isArray(items)) throw new Error(`${path} must be a YAML list (items starting with "- ")`);
      return items.map((item, i) => ({ ...item, id: String(i + 1), order: i + 1 }));
    },
  });
}

const order = z.number().int();
const url = z.url();

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: REVIEWS_DIR }),
  // Image size/format requirements are checked in src/lib/reviews.ts (checkImages).
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      /** Card/cover art for the library catalogue (Steam "capsule_616x353", or "header"). */
      image: image(),
      /** Wide header art for the review page (Steam "library_hero", 1920×620, no text). */
      hero: image(),
      /** Game logo shown over the hero (Steam "logo.png", transparent PNG). */
      logo: image(),
      rating: z.number().min(1).max(10).multipleOf(0.5),
      draft: z.boolean().default(false),
    }),
});

// Homepage CV windows. Logos are paths to files in src/assets/logos/, so a missing file fails the build.
const skills = defineCollection({
  loader: yamlList('src/content/cv/skills.yaml'),
  schema: ({ image }) => z.object({ order, title: z.string(), logo: image(), description: z.string() }),
});

const experience = defineCollection({
  loader: yamlList('src/content/cv/experience.yaml'),
  schema: ({ image }) =>
    z.object({
      order,
      company: z.string(),
      /** Extra line under the company name, e.g. a former name. */
      note: z.string().optional(),
      logo: image(),
      /** Newest first. */
      roles: z.array(z.object({ title: z.string(), duration: z.string() })).min(1),
    }),
});

const certifications = defineCollection({
  loader: yamlList('src/content/cv/certifications.yaml'),
  schema: ({ image }) => z.object({ order, title: z.string(), image: image(), url }),
});

const education = defineCollection({
  loader: yamlList('src/content/cv/education.yaml'),
  schema: ({ image }) => z.object({ order, title: z.string(), academy: z.string(), year: z.string(), image: image() }),
});

const languages = defineCollection({
  loader: yamlList('src/content/cv/languages.yaml'),
  schema: z.object({ order, name: z.string(), level: z.string() }),
});

const credits = defineCollection({
  loader: yamlList('src/content/credits.yaml'),
  schema: z.object({
    order,
    group: z.string(),
    items: z
      .array(z.object({ name: z.string(), author: z.string(), url, license: z.string(), use: z.string() }))
      .min(1),
  }),
});

// /privacy/ sections: one Markdown file each, shown as one window per file.
const privacy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/privacy' }),
  schema: z.object({ title: z.string(), order }),
});

export const collections = { reviews, skills, experience, certifications, education, languages, credits, privacy };
