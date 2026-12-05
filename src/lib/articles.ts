import { getCollection } from 'astro:content';
import type { Lang } from '../data/site';

/** Published articles in one language, newest first. Slug = file name. */
export async function articlesIn(lang: Lang) {
  const all = await getCollection('articles', (a) => a.id.startsWith(`${lang}/`) && !a.data.draft);
  return all
    .map((a) => ({ ...a, slug: a.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function faDate(d: Date) {
  return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long', timeZone: 'UTC' }).format(d);
}
