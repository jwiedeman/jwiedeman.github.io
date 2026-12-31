/**
 * Markdown copies. Writes index.md beside index.html for every page in the sitemap, and links it from the page's head.
 * The server sends index.md when a client asks for "Accept: text/markdown".
 *
 * Runs inside `astro build` (scripts/discovery.mjs). To redo it on a finished build: node scripts/twins.mjs [folder]
 *
 * Docs pages come from their Markdown source, so code, lists and tables stay exactly as written.
 * All other pages are converted from <main>, without controls and navigation.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUTHOR } from '../src/lib/author.mjs';
import { getDocs, docSource, docUrl, lineage, resolveDocLink, shelvesOf, CITE } from '../src/lib/docs.mjs';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', middot: '·', times: '×', deg: '°', mdash: '—', ndash: '–', hellip: '…', larr: '←', rarr: '→', uarr: '↑', darr: '↓', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', bull: '•' };
const decode = (s) => s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
  hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(+dec) : ENTITIES[name] ?? all);

/** The page's JSON-LD, or an empty object. */
export function structuredData(html) {
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  return json ? JSON.parse(json) : {};
}

// ---- docs pages ----

// Code is matched first so that links and markers inside it are left alone.
const FENCE = /^[^\S\n]*(?:>[^\S\n]*)*(?:[-*+]\s+|\d+[.)]\s+)?(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[^\S\n]*(?:>[^\S\n]*)*\1[`~]*[^\S\n]*$/;
const INLINE_CODE = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\2(?!`)/;
const REWRITE = new RegExp(`${FENCE.source}|${INLINE_CODE.source}|${CITE.source}|\\]\\((doc:|/|#)([^)\\s]*)`, 'gm');

function docBody(page, url) {
  return docSource(page).trim().replace(REWRITE, (all, _fence, _ticks, cite, kind, target) => {
    if (cite) return `[${cite}]`;
    if (!kind) return all;
    const href = kind === 'doc:' ? resolveDocLink(target, page.id) : kind + target;
    return `](${new URL(href, url).href}`;
  });
}

function docTwin(id, data) {
  const { books, pages, pairsByTool } = getDocs();
  const page = pages.get(id);
  const book = books.get(page?.book ?? id);
  const link = (p, text = p.title) => `[${text}](${new URL(docUrl(p.id), data.url).href})`;
  const item = (p, text) => `- ${link(p, text)}: ${p.summary}`;
  const how = `[how we verify](${new URL('/docs/how-we-verify/', data.url).href})`;
  const checked = data.lastReviewed;
  const meta = [
    `- URL: ${data.url}`,
    `- Author: [${data.author.name}](${data.author.url})`,
    ...(page ? [
      checked ? `- Sources checked: ${checked}` : null,
      `- Status: ${!checked ? 'not rechecked, so details may be wrong or out of date' : page.status === 'proven' ? 'proven' : 'reviewed, some claims still need individual citations'} (${how})`,
      page.applies_to && `- Applies to: ${page.applies_to}`,
    ] : [`- ${how[0]}H${how.slice(2)}`]),
    book.status !== 'active' && `- Product status: ${book.ended ? `ended ${book.ended}` : book.status === 'dead' ? 'retired' : 'being phased out'}`,
  ].filter(Boolean);

  const out = [`# ${data.name}`, data.description, meta.join('\n')];
  if (page) out.push(docBody(page, data.url));
  if (id === book.id) {
    const chain = lineage(book);
    if (chain.length) out.push('## Product lineage', chain.map((b) => `- ${link(b, b.name)}${b.launched ? ` (${b.launched}–${b.ended ?? ''})` : ''}`).join('\n'));
    for (const s of shelvesOf(book)) out.push(`## ${s.label}`, s.pages.map((p) => item(p)).join('\n'));
    const pairs = pairsByTool.get(book.id) ?? [];
    if (pairs.length) out.push('## Behaves differently on', pairs.map((p) => item(p, books.get(p.book).name)).join('\n'));
  }
  if (page?.sources.length) {
    out.push('## Sources', page.sources.map((s, i) => {
      const indent = ' '.repeat(`${i + 1}. `.length);
      return [`${i + 1}. ${s.url}`, ...s.quotes.map((q) => `${indent}- "${q.replace(/\s+/g, ' ').trim()}"`)].join('\n');
    }).join('\n'));
  }
  return out.join('\n\n') + '\n';
}

// ---- every other page ----

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP = new Set(['script', 'style', 'svg', 'canvas', 'template', 'noscript', 'iframe', 'video', 'audio', 'nav', 'dialog', 'button', 'input', 'select', 'textarea', 'label', 'object']);
const BLOCK = new Set(['main', 'div', 'section', 'article', 'header', 'footer', 'aside', 'figure', 'figcaption', 'form', 'fieldset', 'details', 'summary', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'table', 'pre', 'blockquote', 'hr']);

function parse(html) {
  const root = { tag: 'root', attrs: {}, children: [] };
  const stack = [root];
  const text = (s) => s && stack.at(-1).children.push(decode(s));
  const token = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
  let at = 0;
  for (const m of html.matchAll(token)) {
    text(html.slice(at, m.index));
    at = m.index + m[0].length;
    if (!m[3]) continue;
    const tag = m[3].toLowerCase();
    if (m[2]) {
      const open = stack.findLastIndex((n) => n.tag === tag);
      if (open > 0) stack.length = open;
      continue;
    }
    const attrs = {};
    for (const a of m[4].matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+)))?/g)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
    const node = { tag, attrs, children: [] };
    stack.at(-1).children.push(node);
    if (!VOID.has(tag) && !m[4].endsWith('/')) stack.push(node);
  }
  text(html.slice(at));
  return root;
}

const isNode = (n) => typeof n !== 'string';
const skipped = (n) => isNode(n) && (SKIP.has(n.tag) || n.attrs['aria-hidden'] === 'true' ||
  ('hidden' in n.attrs && n.attrs.role !== 'tabpanel') || /\b(site-search|sr-only|section-index|index-row__id|post-meta|doc-head__meta)(?![\w-])/.test(n.attrs.class ?? ''));
const backLink = (n) => n.tag === 'a' && plain(n).trim().startsWith('←');
const plain = (n) => (isNode(n) ? n.children.map(plain).join('') : n);
const find = (n, tag) => { for (const c of n.children) if (isNode(c)) { const hit = c.tag === tag ? c : find(c, tag); if (hit) return hit; } };
const fence = (s, min) => '`'.repeat(Math.max(min, ...[...s.matchAll(/`+/g)].map((m) => m[0].length + 1)));

function inline(nodes, url) {
  let out = '';
  let last;
  for (const n of nodes) {
    if (skipped(n) || backLink(n)) continue;
    let s;
    if (!isNode(n)) {
      s = n.replace(/\s+/g, ' ').replace(/[\\`*]|<(?=[a-z/!])/gi, '\\$&');
      if (last?.tag === 'span' && /^[\p{L}\d]/u.test(s) && !/\s$/.test(out)) s = ` ${s}`;
    }
    else if (n.tag === 'br') s = '\n';
    else if (n.tag === 'img') s = n.attrs.alt ? `![${n.attrs.alt}](${new URL(n.attrs.src, url).href})` : '';
    else if (n.tag === 'code' || n.tag === 'kbd') {
      const code = plain(n).replace(/\s+/g, ' ').trim();
      const ticks = fence(code, 1);
      const pad = /^`|`$/.test(code) ? ' ' : '';
      s = code && ticks + pad + code + pad + ticks;
    } else {
      s = inline(n.children, url);
      const mark = { strong: '**', b: '**', em: '*', i: '*' }[n.tag];
      const [, before, core, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
      if (core && mark) s = `${before}${mark}${core}${mark}${after}`;
      if (core && n.tag === 'q') s = `${before}"${core}"${after}`;
      if (core && n.tag === 'a' && n.attrs.href && n.attrs.href !== '#') s = `${before}[${core.replace(/\s+/g, ' ')}](${new URL(n.attrs.href, url).href})${after}`;
      // Labels laid out by CSS have no space between them in the HTML.
      const label = (x) => BLOCK.has(x.tag) || x.tag === 'span' || x.tag === 'time';
      if (core && last && (label(n) || label(last)) && !/\s$/.test(out) && !before) s = ` · ${s}`;
    }
    if (!s) continue;
    out += s;
    last = isNode(n) ? n : null;
  }
  return out;
}

const tidy = (s) => s.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim();
const indent = (s, by) => s.replace(/\n(?=[^\n])/g, '\n' + by);

function table(node, url) {
  const rows = [];
  (function walk(n) { for (const c of n.children) if (isNode(c)) c.tag === 'tr' ? rows.push(c) : walk(c); })(node);
  const cells = rows.map((r) => r.children.filter((c) => c.tag === 'th' || c.tag === 'td').map((c) => tidy(inline(c.children, url)).replace(/\n/g, ' ').replace(/\|/g, '\\|')));
  const width = Math.max(0, ...cells.map((r) => r.length));
  if (!width) return '';
  const line = (r) => `| ${Array.from({ length: width }, (_, i) => r[i] ?? '').join(' | ')} |`;
  return [line(cells[0]), line(Array(width).fill('---')), ...cells.slice(1).map(line)].join('\n');
}

function blocks(nodes, url) {
  const out = [];
  let run = [];
  const flush = () => {
    const s = tidy(inline(run, url));
    if (s) out.push(s);
    run = [];
  };
  const hasBlock = (n) => isNode(n) && !skipped(n) && (BLOCK.has(n.tag) || (n.tag !== 'a' && n.children.some(hasBlock)));
  for (const n of nodes) {
    if (skipped(n)) continue;
    if (!hasBlock(n)) { run.push(n); continue; }
    flush();
    if (/^h[1-6]$/.test(n.tag)) {
      const s = tidy(inline(n.children, url)).replace(/\n/g, ' ');
      if (s) out.push(`${'#'.repeat(+n.tag[1])} ${s}`);
    } else if (n.tag === 'pre') {
      const code = plain(n).replace(/^\n|\s+$/g, '');
      const cls = `${n.attrs.class ?? ''} ${find(n, 'code')?.attrs.class ?? ''}`;
      const lang = n.attrs['data-language'] ?? /language-(\S+)/.exec(cls)?.[1] ?? '';
      const ticks = fence(code, 3);
      if (code) out.push(`${ticks}${lang === 'plaintext' ? '' : lang}\n${code}\n${ticks}`);
    } else if (n.tag === 'ul' || n.tag === 'ol') {
      let i = Number(n.attrs.start ?? 1);
      const items = n.children.filter((c) => c.tag === 'li' && !skipped(c)).map((c) => blocks(c.children, url)).filter((b) => b.length);
      const loose = items.some((b) => b.some((s) => s.startsWith('```')) || b.length > 2);
      const lines = items.map((b) => {
        const mark = n.tag === 'ol' ? `${i++}. ` : '- ';
        return mark + indent(b.join(loose ? '\n\n' : '\n'), ' '.repeat(mark.length));
      });
      if (lines.length) out.push(lines.join(loose ? '\n\n' : '\n'));
    } else if (n.tag === 'dt' || n.tag === 'summary') {
      const s = tidy(inline(n.children, url)).replace(/\*\*/g, '');
      if (s) out.push(`**${s}**`);
    } else if (n.tag === 'table') out.push(table(n, url));
    else if (n.tag === 'hr') out.push('---');
    else if (n.tag === 'blockquote') out.push('> ' + blocks(n.children, url).join('\n\n').replace(/\n/g, '\n> '));
    else out.push(...blocks(n.children, url));
  }
  flush();
  return out.filter(Boolean);
}

function pageTwin(html, url, data) {
  const head = html.slice(0, html.indexOf('<body'));
  const main = parse(html.match(/<main\b[\s\S]*<\/main>/)[0]);
  const h1 = find(main, 'h1');
  const title = tidy(inline(h1.children, url)).replace(/\n/g, ' ');
  h1.children = [];
  const body = blocks(main.children, url).join('\n\n');
  const description = decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const article = data.mainEntity ?? data;
  const meta = [
    `- URL: ${url}`,
    article.author?.name && `- Author: [${article.author.name}](${article.author.url})`,
    article.datePublished && `- Published: ${article.datePublished}`,
    article.dateModified && `- Updated: ${article.dateModified}`,
  ].filter(Boolean).join('\n');
  // The site's fallback description says nothing about the page.
  const lead = description && !description.startsWith(`${AUTHOR} —`) && !body.includes(description) ? [description] : [];
  return [`# ${title}`, ...lead, meta, body].filter(Boolean).join('\n\n') + '\n';
}

// ---- build ----

export function writeTwins(dir) {
  const { books, pages } = getDocs();
  const urls = [...readFileSync(join(dir, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const url of urls) {
    const path = decodeURIComponent(new URL(url).pathname);
    const file = join(dir, path, 'index.html');
    const html = readFileSync(file, 'utf8');
    const data = structuredData(html);
    const id = path.startsWith('/docs/') ? path.slice(6, -1) : '';
    writeFileSync(join(dir, path, 'index.md'), pages.has(id) || books.has(id) ? docTwin(id, data) : pageTwin(html, url, data));
    if (html.includes('type="text/markdown"')) continue;
    const canonical = `<link rel="canonical" href="${url}">`;
    if (!html.includes(canonical)) throw new Error(`No canonical link to attach the Markdown copy to: ${path}`);
    writeFileSync(file, html.replace(canonical, () => `${canonical}<link rel="alternate" type="text/markdown" href="${url}index.md">`));
  }
  return urls.length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`${writeTwins(resolve(process.argv[2] ?? 'dist'))} Markdown copies written`);
}
