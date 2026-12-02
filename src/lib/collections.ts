import { getCollection, type CollectionEntry } from 'astro:content';

/** Collections loaded from a YAML list (see yamlList() in src/content.config.ts). */
type ListCollection = 'skills' | 'experience' | 'certifications' | 'education' | 'languages' | 'credits';

/**
 * The items of a YAML list collection, in the order they are written in the file.
 * Fails the build if the list is empty. On a YAML syntax error Astro only logs the error and carries on
 * without that file's entries (the build script uses `--force` so stale cached entries aren't reused),
 * which would otherwise make a page section silently disappear.
 */
export async function getList<C extends ListCollection>(collection: C): Promise<CollectionEntry<C>['data'][]> {
  const entries = await getCollection(collection);
  if (entries.length === 0) {
    throw new Error(`The "${collection}" list is empty. Check its YAML file in src/content/ for a syntax error.`);
  }
  return entries.map((e) => e.data).sort((a, b) => a.order - b.order);
}
