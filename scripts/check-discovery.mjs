import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { getDocs, docUrl, movedDocs } from '../src/lib/docs.mjs';
import { matchTitles } from '../src/scripts/docs-titles.ts';

const read = path => readFileSync(join('dist', path), 'utf8');
const site = new URL(read('robots.txt').match(/^Sitemap: (.+)$/m)[1]);
assert.equal(site.pathname, '/sitemap.xml');
assert.equal(site.protocol, 'https:');
const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const urls = new Set(listed);
assert.equal(urls.size, listed.length, 'Duplicate sitemap entries');
const absolute = path => new URL(path, site).href;
const { books, pages } = getDocs();
const catalog = read('llms.txt');
const index = JSON.parse(read('docs/titles.json'));
for (const [query, target] of Object.entries({
  'shopify ga4': 'shopify/with/google-analytics',
  'ga4 yola': 'yola/with/google-analytics',
  'how do i invite someone to heap': 'heap/admin/add-users',
  'hotjar session limits': 'hotjar/reference/limits',
  'heap permissions': 'heap/admin/roles',
  'remove teammate chartbeat': 'chartbeat/admin/remove-users',
  'ga4 add users': 'google-analytics/admin/add-users',
  'gtm': 'google-tag-manager',
})) {
  assert.equal(matchTitles(index, query).hits[0]?.url, docUrl(target), query);
}
for (const id of books.keys()) assert.ok(catalog.includes('(' + absolute(docUrl(id)) + ')'), id);
for (const path of Object.keys(movedDocs())) assert.ok(!urls.has(absolute(path + '/')), path);

const titles = new Set();
const descriptions = new Set();
const remaining = new Set(urls);
const linked = new Set();
for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const html = read(file);
  const path = '/' + file.replaceAll('\\', '/').slice(0, -'index.html'.length);
  const url = absolute(path);
  // A code-related meta description can itself mention a closing head tag.
  const head = html.slice(0, html.indexOf('<body'));
  if (path === '/search/') {
    assert.match(head, /name="robots" content="noindex"/);
    assert.ok(!urls.has(url));
    continue;
  }
  if (!html.includes('data-pagefind-body')) continue;
  for (const match of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    const target = absolute(match[1].replace(/\/?$/, '/'));
    if (target !== url) linked.add(target);
  }
  assert.ok(remaining.delete(url), 'Missing from sitemap: ' + path);
  assert.equal(head.match(/rel="canonical" href="([^"]+)"/)?.[1], url, path);
  assert.equal(head.match(/property="og:url" content="([^"]+)"/)?.[1], url, path);
  if (!path.startsWith('/docs/')) continue;
  const title = head.match(/<title>(.+?)<\/title>/s)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title: ' + path);
  assert.ok(description && !descriptions.has(description), 'Missing or duplicate description: ' + path);
  titles.add(title);
  descriptions.add(description);
  if (path === '/docs/') continue;
  const graph = JSON.parse(head.match(/type="application\/ld\+json">(.+?)<\/script>/s)[1]);
  assert.equal(graph.url, url, path);
  assert.equal(graph.breadcrumb.itemListElement.at(-1).item, url, path);
  const page = pages.get(path.slice(6, -1));
  if (!page) {
    assert.equal(graph['@type'], 'CollectionPage', path);
    continue;
  }
  assert.equal(graph.mainEntity['@type'], 'TechArticle', path);
  assert.deepEqual(graph.mainEntity.citation, page.sources.map(s => s.url), path);
  assert.equal(graph.lastReviewed, html.match(/<time datetime="([^"]+)"/)?.[1], path);
  assert.equal((html.match(/<li id="source-\d+"/g) ?? []).length, page.sources.length, path);
}
assert.equal(remaining.size, 0, 'Unexpected sitemap entries: ' + [...remaining].slice(0, 4));
for (const id of new Set([...books.keys(), ...pages.keys()])) {
  const url = absolute(docUrl(id));
  assert.ok(urls.has(url), id);
  assert.ok(linked.has(url), 'No internal links to ' + url);
}
console.log(`${urls.size} canonical pages, ${books.size} books, ${pages.size} articles checked`);
