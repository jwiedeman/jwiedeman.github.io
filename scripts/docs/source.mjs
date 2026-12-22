/**
 * Read a source the way the verifier reads it: node scripts/docs/source.mjs <url> [search words]
 * Prints the page's plain text, or only the passages around the search words. Copy quotes from here and they will verify.
 * Pages are cached in .cache/sources for 7 days. Set FRESH=1 to skip the cache.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CACHE = resolve('.cache/sources');
const WEEK = 7 * 864e5;
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: '-', mdash: '-', hellip: '...', rarr: '→', copy: '©', reg: '®', trade: '™' };
const codePoint = (n) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ');

export function toText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<\/?(p|div|li|ul|ol|h[1-6]|tr|td|th|table|section|article|br|pre|dt|dd|blockquote)\b[^>]*>/gi, '\n')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => codePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => codePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m)
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .trim();
}

/** Compare words, not typography: case, spacing, quote marks, dashes and Markdown marks are ignored. */
export const normalize = (s) =>
  s.normalize('NFKC').toLowerCase().replace(/[\u2018\u2019\u201c\u201d'"`*_\\]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/[\u200b-\u200d\ufeff\u00ad]/g, '').replace(/\s+/g, '');

/** { status, text } or { status: 0, error }. Failures are never cached. */
export async function readSource(url, { timeout = 12000 } = {}) {
  const file = join(CACHE, createHash('sha1').update(url).digest('hex') + '.txt');
  if (!process.env.FRESH) {
    try {
      if (Date.now() - statSync(file).mtimeMs < WEEK) return { status: 200, text: readFileSync(file, 'utf8'), cached: true };
    } catch { /* not cached */ }
  }
  // GitHub's file viewer builds the page in the browser; the raw file is the same content.
  const target = url.split('#')[0].replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\//, 'https://raw.githubusercontent.com/$1/');
  try {
    const res = await fetch(target, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; docs-source-check)', accept: 'text/html,text/plain,application/json,*/*' }, signal: AbortSignal.timeout(timeout) });
    if (!res.ok) {
      await res.body?.cancel();
      return { status: res.status, text: '' };
    }
    const type = res.headers.get('content-type') ?? '';
    if (/pdf|image|octet-stream|zip/.test(type)) return { status: 200, text: '', error: `unreadable type ${type}` };
    const raw = await res.text();
    const text = /html/.test(type) ? toText(raw) : raw;
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(file, text);
    return { status: 200, text };
  } catch (e) {
    return { status: 0, text: '', error: String(e.cause?.code ?? e.name) };
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [url, ...words] = process.argv.slice(2);
  const r = await readSource(url);
  if (!r.text) {
    console.error(`cannot read: ${r.status} ${r.error ?? ''}`);
    process.exitCode = 1;
  } else print(r.text, words.join(' ').toLowerCase());
}

function print(text, query) {
  const lines = text.split('\n');
  if (!query) console.log(text);
  else {
    const show = new Set(lines.flatMap((l, i) => (l.toLowerCase().includes(query) ? [i - 2, i - 1, i, i + 1, i + 2, i + 3] : [])));
    const out = lines.filter((_, i) => show.has(i));
    console.log(out.length ? out.join('\n') : `no match for "${query}" in ${lines.length} lines`);
  }
}
