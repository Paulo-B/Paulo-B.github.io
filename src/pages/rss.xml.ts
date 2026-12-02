// RSS feed of published game reviews, newest first. Built from the review frontmatter,
// so every new review appears here automatically.
// The feed names a WebSub hub; the deploy workflow pings that hub whenever the feed changes,
// so subscribers (feed readers, and search engines that support WebSub) hear about it straight away.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getReviews, reviewUrl } from '../lib/reviews';
import { profile } from '../data/profile';
import { site } from '../data/site';

const WEBSUB_HUB = 'https://pubsubhubbub.appspot.com/';

export async function GET(context: APIContext) {
  const reviews = await getReviews();
  const self = new URL('/rss.xml', context.site).href;
  return rss({
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    title: `${site.name} · Game Reviews`,
    description: `Personal game reviews by ${profile.name}.`,
    site: context.site!,
    items: reviews.map((review) => ({
      title: review.data.title,
      description: `${review.data.description} (${review.data.rating}/10)`,
      pubDate: review.data.date,
      link: reviewUrl(review),
    })),
    customData: [
      '<language>en-gb</language>',
      `<atom:link rel="self" type="application/rss+xml" href="${self}"/>`,
      `<atom:link rel="hub" href="${WEBSUB_HUB}"/>`,
    ].join(''),
  });
}
