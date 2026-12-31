import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { structuredData, writeTwins } from './twins.mjs';

// Use emitted canonicals so redirects, search and standalone demos stay out.
export default function discovery() {
  return {
    name: 'discovery',
    hooks: {
      'astro:build:done'({ dir, pages, logger }) {
        const urls = new Map();
        for (const { pathname } of pages) {
          const path = pathname.replace(/^\/+|\/+$/g, '');
          const file = new URL(path ? path + '/index.html' : 'index.html', dir);
          const html = readFileSync(file, 'utf8');
          const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
          if (!canonical || html.includes('name="robots" content="noindex"')) continue;
          if (urls.has(canonical)) throw new Error('Duplicate canonical: ' + canonical);
          // Only dates a page states itself: docs use the day their sources were checked, posts their own dates.
          const { mainEntity } = structuredData(html);
          urls.set(canonical, mainEntity?.dateModified ?? mainEntity?.datePublished);
        }
        const entries = [...urls].sort(([a], [b]) => (a < b ? -1 : 1))
          .map(([url, date]) => `  <url><loc>${url}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`);
        const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries, '</urlset>', ''].join('\n');
        if (!urls.size || urls.size > 50000 || Buffer.byteLength(xml) > 52428800) {
          throw new Error('Check sitemap size: ' + urls.size);
        }
        writeFileSync(new URL('sitemap.xml', dir), xml);
        logger.info(`Listed ${urls.size} canonical pages, wrote ${writeTwins(fileURLToPath(dir))} Markdown copies`);
      },
    },
  };
}
