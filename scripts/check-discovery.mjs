import assert from 'node:assert/strict';
/** Checks a finished build: node scripts/check-discovery.mjs [folder] (default dist). */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { getDocs, docUrl, movedDocs } from '../src/lib/docs.mjs';
import { AUTHOR, author } from '../src/lib/author.mjs';
import { structuredData } from './twins.mjs';
import { matchTitles } from '../src/scripts/docs-titles.ts';

const dist = process.argv[2] ?? 'dist';
const read = path => readFileSync(join(dist, path), 'utf8');
const site = new URL(read('robots.txt').match(/^Sitemap: (.+)$/m)[1]);
assert.equal(site.pathname, '/sitemap.xml');
assert.equal(site.protocol, 'https:');
const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const urls = new Set(listed);
const lastmod = new Map([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));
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

const howUrl = '/docs/how-we-verify/';
const person = author(site);
const day = date => date ? new Date(date).toISOString().slice(0, 10) : undefined;
const count = (text, pattern) => (text.match(pattern) ?? []).length;
const squash = text => text.replace(/\s+/g, '');
const unescape = text => text.replace(/<[^>]+>/g, '')
  .replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(+dec))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

/** The Markdown copy must hold what the page holds, and none of its controls. */
function checkTwin(path, html, page) {
  const md = read(path + 'index.md');
  assert.match(md, /^# \S.*\n\n/, 'Markdown copy lacks its title: ' + path);
  assert.ok(md.includes(`\n- URL: ${absolute(path)}\n`), 'Markdown copy lacks its URL: ' + path);
  assert.doesNotMatch(md, /Search docs \(press|^Show more$|^On this page$|\[#\]\(#|\]\(doc:|\[\[fact:/m, 'Interface text or unresolved link in Markdown copy: ' + path);
  if (!path.startsWith('/docs/')) return;
  assert.ok(md.includes(`\n- Author: [${AUTHOR}](${person.url})\n`), 'Markdown copy lacks its author: ' + path);
  if (!page) return;
  const body = html.slice(html.indexOf('<div class="doc-body">'), html.indexOf('<footer class="doc-foot"'));
  const [text, sources = ''] = md.split(/\n## Sources\n(?=\n1\. http)/);
  assert.ok(text.includes(page.summary), 'Markdown copy lacks its summary: ' + path);
  assert.equal(md.match(/^- Sources checked: (.+)$/m)?.[1], day(page.checked), path);
  const flat = squash(text);
  for (const [, code] of body.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)) assert.ok(flat.includes(squash(unescape(code))), 'Code differs in Markdown copy: ' + path);
  assert.ok(count(text, /^\s*(?:>\s*)?(`{3,}|~{3,})/gm) >= 2 * count(body, /<pre/g), 'Unfenced code in Markdown copy: ' + path);
  assert.ok(count(text, /^\s*\|?[\s:|-]*---[\s:|-]*$/gm) >= count(body, /<table>/g), 'Lost table in Markdown copy: ' + path);
  if (/<ol/.test(body)) assert.match(text, /^\s*(?:[-*>] )?\d+[.)] /m, 'Lost numbered list in Markdown copy: ' + path);
  for (const [, n] of body.matchAll(/<sup class="doc-cite"[^>]*><a href="#source-(\d+)"/g)) assert.ok(text.includes(`[${n}]`), `Lost citation ${n} in Markdown copy: ` + path);
  assert.doesNotMatch(text.replace(/`[^`]*`/g, ''), /\[\^\d+\]/, 'Unconverted citation in Markdown copy: ' + path);
  page.sources.forEach((source, i) => {
    assert.ok(sources.includes(`\n${i + 1}. ${source.url}\n`), `Lost source ${i + 1} in Markdown copy: ` + path);
    for (const quote of source.quotes) assert.ok(sources.includes(`- "${quote.replace(/\s+/g, ' ').trim()}"\n`), 'Lost quote in Markdown copy: ' + path);
  });
}

const titles = new Set();
const descriptions = new Set();
const remaining = new Set(urls);
const linked = new Set();
for (const file of readdirSync(dist, { recursive: true })) {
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
  assert.ok(head.includes(`<link rel="alternate" type="text/markdown" href="${url}index.md">`), 'No link to the Markdown copy: ' + path);
  const page = path.startsWith('/docs/') ? pages.get(path.slice(6, -1)) : undefined;
  checkTwin(path, html, page);
  const graph = structuredData(html);
  const isPost = /^\/blog\/.+/.test(path);
  assert.equal(lastmod.get(url), isPost ? graph.mainEntity.dateModified ?? graph.mainEntity.datePublished : day(page?.checked), 'Wrong sitemap date: ' + path);
  if (path === '/about/') {
    const full = graph['@graph'].find(node => node['@type'] === 'Person');
    for (const key of Object.keys(person)) assert.equal(full[key], person[key], 'About page and author differ: ' + key);
    // Only profiles the site itself links to.
    for (const profile of full.sameAs) assert.ok(read('contact/index.html').includes(`href="${profile}"`), profile);
  }
  if (path.startsWith('/docs/') || isPost) {
    assert.match(html, new RegExp(`By <a rel="author" href="/about/"[^>]*>${AUTHOR}</a>`), 'No byline: ' + path);
    assert.deepEqual((graph.mainEntity ?? graph).author, person, 'No author in JSON-LD: ' + path);
  }
  if (isPost) {
    assert.equal(graph.mainEntity['@type'], 'BlogPosting', path);
    assert.match(graph.mainEntity.datePublished, /^\d{4}-\d\d-\d\d$/, path);
  }
  if (!path.startsWith('/docs/')) continue;
  const title = head.match(/<title>(.+?)<\/title>/s)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title: ' + path);
  assert.ok(description && !descriptions.has(description), 'Missing or duplicate description: ' + path);
  titles.add(title);
  descriptions.add(description);
  if (path === '/docs/') continue;
  assert.equal(graph.url, url, path);
  assert.equal(graph.breadcrumb.itemListElement.at(-1).item, url, path);
  if (path === howUrl) {
    const checked = [...pages.values()].filter(p => p.checked);
    const proven = checked.filter(p => p.status === 'proven');
    const counts = {
      proven: proven.length, reviewed: checked.length - proven.length, unchecked: pages.size - checked.length,
      quotes: proven.flatMap(p => p.sources.flatMap(s => s.quotes)).length,
      sources: new Set(proven.flatMap(p => p.sources.map(s => s.url))).size,
    };
    for (const [key, value] of Object.entries(counts)) {
      assert.equal(html.match(new RegExp(`data-count="${key}"[^>]*>([\\d,]+)<`))?.[1].replaceAll(',', ''), String(value), 'Wrong count: ' + key);
    }
    continue;
  }
  assert.ok(html.includes(`<a href="${howUrl}">How we verify</a>`), 'No link to how we verify: ' + path);
  if (!page) {
    assert.equal(graph['@type'], 'CollectionPage', path);
    continue;
  }
  assert.equal(graph.mainEntity['@type'], 'TechArticle', path);
  assert.equal(graph.mainEntity.dateModified, day(page.checked), path);
  assert.deepEqual(graph.mainEntity.citation, page.sources.map(s => s.url), path);
  assert.equal(graph.lastReviewed, html.match(/<time datetime="([^"]+)"/)?.[1], path);
  assert.equal((html.match(/<li id="source-\d+"/g) ?? []).length, page.sources.length, path);
}
assert.ok(!existsSync(join(dist, 'search/index.md')), 'Search page has a Markdown copy');
assert.equal(remaining.size, 0, 'Unexpected sitemap entries: ' + [...remaining].slice(0, 4));
for (const id of new Set([...books.keys(), ...pages.keys()])) {
  const url = absolute(docUrl(id));
  assert.ok(urls.has(url), id);
  assert.ok(linked.has(url), 'No internal links to ' + url);
}
console.log(`${urls.size} canonical pages, ${books.size} books, ${pages.size} articles checked`);
