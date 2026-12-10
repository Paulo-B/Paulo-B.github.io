// Helpers for schema.org JSON-LD (structured data read by search engines).
import { profile } from '../data/site';

/** The site owner as a schema.org Person. Every page refers to the same node through its `@id`. */
export function person(site: URL) {
  const home = new URL('/', site).href;
  return { '@type': 'Person', '@id': `${home}#person`, name: profile.name, url: home };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so the text can never close the tag early. */
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
