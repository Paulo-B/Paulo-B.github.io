import { getCollection, type CollectionEntry } from 'astro:content';
import { reviewPath } from './paths';

export type Review = CollectionEntry<'reviews'>;

/** Published reviews, newest first. Drafts are excluded. Fails the build if an image breaks the rules below. */
export async function getReviews(): Promise<Review[]> {
  const all = await getCollection('reviews', ({ data }) => !data.draft);
  all.forEach(checkImages);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Review image requirements:
 *   image (cover) — at least 460px wide            (Steam capsule_616x353.jpg, or header.jpg)
 *   hero          — at least 1600px wide, ~3.1:1   (Steam library_hero.jpg, 1920×620)
 *   logo          — PNG (transparent), ≥ 400px wide (Steam logo.png)
 */
function checkImages(review: Review) {
  const { image, hero, logo } = review.data;
  const problems: string[] = [];
  if (image.width < 460) problems.push(`image (cover) is ${image.width}px wide; needs at least 460px`);
  if (hero.width < 1600) problems.push(`hero is ${hero.width}px wide; needs at least 1600px`);
  if (Math.abs(hero.width / hero.height - 1920 / 620) > 0.1)
    problems.push(`hero is ${hero.width}×${hero.height}; needs a ~1920×620 (3.1:1) ratio`);
  if (logo.format !== 'png') problems.push(`logo is ${logo.format}; needs a transparent PNG`);
  if (logo.width < 400) problems.push(`logo is ${logo.width}px wide; needs at least 400px`);
  if (problems.length) {
    throw new Error(`Review "${review.id}" has image problems:\n  - ${problems.join('\n  - ')}`);
  }
}

/** Site path of a review page, e.g. `/game-reviews/control/`. */
export function reviewUrl(review: Review): string {
  return reviewPath(review.id);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
