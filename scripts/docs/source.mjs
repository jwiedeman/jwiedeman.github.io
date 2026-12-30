/**
 * Read a source the way the verifier reads it: node scripts/docs/source.mjs <url> [search words]
 * Prints the page's plain text, or only the passages around the search words. Copy quotes from here and they will verify.
 * Pages are cached in .cache/sources for 7 days. Set FRESH=1 to skip the cache.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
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

const cacheFile = (url) => join(CACHE, createHash('sha1').update(url).digest('hex') + '.txt');
export function isCached(url) {
  try {
    return !process.env.FRESH && Date.now() - statSync(cacheFile(url)).mtimeMs < WEEK;
  } catch {
    return false;
  }
}

/** Compare words, not typography: case, spacing, quote marks, dashes and Markdown marks are ignored. */
export const normalize = (s) =>
  s.normalize('NFKC').toLowerCase().replace(/[\u2018\u2019\u201c\u201d'"`*_\\]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/[\u200b-\u200d\ufeff\u00ad]/g, '').replace(/\s+/g, '');

/** Needs pdftotext (ships with Git for Windows; poppler elsewhere). */
function pdfText(buffer) {
  const dir = mkdtempSync(join(tmpdir(), 'docs-pdf-'));
  try {
    writeFileSync(join(dir, 'in.pdf'), buffer);
    return execFileSync('pdftotext', ['-enc', 'UTF-8', join(dir, 'in.pdf'), '-'], { maxBuffer: 1 << 27, timeout: 30000, stdio: ['ignore', 'pipe', 'ignore'] }).toString('utf8').trim();
  } catch {
    return '';
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** For the few sites (webflow.com) that send more than the 16 KB of response headers Node accepts. */
function readWithCurl(url, file, timeout) {
  try {
    const out = execFileSync('curl', ['-sL', '--max-time', String(timeout / 1000), '-A', 'Mozilla/5.0 (compatible; docs-source-check)', '-H', 'accept-language: en-US,en;q=0.9', '-w', '\n%{http_code}', '--', url], { maxBuffer: 1 << 27 }).toString('utf8');
    const cut = out.lastIndexOf('\n');
    const status = Number(out.slice(cut + 1));
    if (status !== 200) return { status, text: '' };
    const text = toText(out.slice(0, cut));
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(file, text);
    return { status, text };
  } catch {
    return { status: 0, text: '', error: 'curl failed' };
  }
}

/** { status, text } or { status: 0, error }. Failures are never cached. */
export async function readSource(url, options) {
  // Read the public article body, without navigation or related articles.
  // Only substitute the vendor's own canonical page, never an archive snapshot.
  const match = url.match(/^(https:\/\/(?:help\.(?:adroll\.com|chartbeat\.com|heap\.io|hotjar\.com)|helpcenter(?:-classic)?\.yola\.com))\/hc\/en-us\/articles\/(\d+)(?:-|$)/);
  if (match) {
    const [, origin, id] = match;
    const result = await load(`${origin}/api/v2/help_center/en-us/articles/${id}.json`, options);
    if (result.text) {
      try {
        const { article } = JSON.parse(result.text);
        if (String(article.id) === id && article.html_url === url && !article.draft && article.body) {
          return { ...result, text: toText(article.body) };
        }
      } catch { /* Some help centers serve an HTML shell here. Read the linked page below. */ }
    }
  }
  const r = await load(url, options);
  // Markdown sources can hold notes in HTML comments that no reader of the published page sees. Code blocks show theirs.
  return /\.mdx?([?#]|$)/i.test(url) ? { ...r, text: r.text.split(/(^[ \t]*```[\s\S]*?^[ \t]*```)/m).map((part, i) => (i % 2 ? part : part.replace(/<!--[\s\S]*?-->/g, ' '))).join('') } : r;
}

async function load(url, { timeout = 12000 } = {}) {
  const file = cacheFile(url);
  if (isCached(url)) return { status: 200, text: readFileSync(file, 'utf8'), cached: true };
  // A host that said "too many requests" is left alone for a while, by every process that shares this cache.
  const cooling = join(CACHE, `cooldown-${new URL(url).host.replace(/[^a-z0-9.-]/gi, '_')}`);
  try {
    if (Number(readFileSync(cooling, 'utf8')) > Date.now()) return { status: 429, text: '', error: 'host is cooling down, use another source or try later' };
  } catch { /* not cooling */ }
  // GitHub's file viewer builds the page in the browser; the raw file is the same content.
  const target = url.split('#')[0].replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\//, 'https://raw.githubusercontent.com/$1/');
  try {
    const res = await fetch(target, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; docs-source-check)', accept: 'text/html,text/plain,application/json,*/*', 'accept-language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(timeout) });
    if (!res.ok) {
      await res.body?.cancel();
      if (res.status === 429) {
        const wait = Math.min(Math.max(Number(res.headers.get('retry-after')) || 0, 120), 3600);
        mkdirSync(CACHE, { recursive: true });
        writeFileSync(cooling, String(Date.now() + wait * 1000));
      }
      return { status: res.status, text: '' };
    }
    const type = res.headers.get('content-type') ?? '';
    if (/pdf/.test(type)) {
      const text = pdfText(Buffer.from(await res.arrayBuffer()));
      if (!text) return { status: 200, text: '', error: 'PDF without text, or pdftotext is not installed' };
      mkdirSync(CACHE, { recursive: true });
      writeFileSync(file, text);
      return { status: 200, text };
    }
    if (/image|octet-stream|zip/.test(type)) return { status: 200, text: '', error: `unreadable type ${type}` };
    const raw = await res.text();
    const text = /html/.test(type) ? toText(raw) : raw;
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(file, text);
    return { status: 200, text };
  } catch (e) {
    if (e.cause?.code === 'UND_ERR_HEADERS_OVERFLOW') return readWithCurl(target, file, timeout);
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
