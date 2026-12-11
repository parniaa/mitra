import { getCollection } from 'astro:content';
import type { Lang } from '../data/site';

/** Published articles in one language, newest first. Slug = file name. */
export async function articlesIn(lang: Lang) {
  const all = await getCollection('articles', (a) => a.id.startsWith(`${lang}/`) && !a.data.draft);
  return all
    .map((a) => ({ ...a, slug: a.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function articleDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-CA', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

export const ARTICLE_PATHS = { en: '/articles', fa: '/fa/articles' } as const;
