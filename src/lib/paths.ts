// Where reviews live on disk and on the site.
// Kept free of `astro:*` imports so astro.config.mjs can import it too.

/** Review Markdown files, relative to the project root. The file name (without .md) is the review's URL slug. */
export const REVIEWS_DIR = './src/content/reviews';

/** Site path of a review page, from its slug (the review's file name without .md). */
export function reviewPath(slug: string): string {
  return `/game-reviews/${slug}/`;
}
