import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { appendFile } from 'node:fs/promises';

const cleanPageRedirects = {
  name: 'clean-page-redirects',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      // Netlify also serves Astro's generated .html files directly.
      const redirects = pages
        .map(({ pathname }) => `/${pathname.replace(/^\/+|\/+$/g, '')}`)
        .filter((path) => path !== '/404')
        .map((path) => path === '/' ? '/index.html  /  301!' : `${path}.html  ${path}  301!`);
      await appendFile(new URL('_redirects', dir), `\n${redirects.join('\n')}\n`);
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.mitrabehboudi.com',
  // Keep the URLs Google already knows (/fa, /toronto: no trailing slash).
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') }), cleanPageRedirects],
});
