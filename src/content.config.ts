import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { REVIEWS_DIR } from './lib/paths';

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

export const collections = { reviews };
