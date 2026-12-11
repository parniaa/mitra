import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per article: src/content/articles/<lang>/<slug>.md.
// Use the same file name for translations to link them as language alternates.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // Shown in Google results and link previews; one or two sentences.
    description: z.string().max(180),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Slugs from src/data/topics.ts shown as "related services" under the article.
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
