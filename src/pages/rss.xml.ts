// RSS feed of published game reviews, newest first. Built from the review frontmatter,
// so every new review appears here automatically.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getReviews } from '../lib/reviews';
import { profile } from '../data/profile';

export async function GET(context: APIContext) {
  const reviews = await getReviews();
  return rss({
    title: "Paulo Bento's Lair · Game Reviews",
    description: `Personal game reviews by ${profile.name}.`,
    site: context.site!,
    items: reviews.map((review) => ({
      title: review.data.title,
      description: `${review.data.description} (${review.data.rating}/10)`,
      pubDate: review.data.date,
      link: `/game-reviews/${review.id}/`,
    })),
    customData: '<language>en-gb</language>',
  });
}
