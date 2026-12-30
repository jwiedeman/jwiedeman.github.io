/**
 * Prove the citations: node scripts/docs/verify.mjs [book-or-page-id ...]
 * Opens every source of every `proven` page and looks for the quotes. Fails if a page is gone or a quote is not on it.
 * Also fails on a source scripts cannot read (blocked, empty shell), because nobody can recheck it. Timeouts, rate limits
 * and server errors are listed as "try again" and do not fail.
 */
import { getDocs } from '../../src/lib/docs.mjs';
import { readSource, normalize, isCached } from './source.mjs';

const only = new Set(process.argv.slice(2));
const { books, pages } = getDocs();
const unknown = [...only].filter((id) => !books.has(id) && !pages.has(id));
if (unknown.length) {
  console.error(`unknown book or page: ${unknown.join(', ')}`);
  process.exit(1);
}
for (const id of only) {
  if (!books.has(id) && pages.get(id).status !== 'proven') {
    console.error(`${id} is not marked proven. Check its sources manually.`);
    process.exit(1);
  }
}
const wanted = [...pages.values()].filter((p) =>
  p.status === 'proven' && (!only.size || only.has(p.book) || only.has(p.id))
);
const byUrl = new Map();
for (const p of wanted) for (const s of p.sources) byUrl.set(s.url, [...(byUrl.get(s.url) ?? []), { page: p.id, quotes: s.quotes }]);

// 24 connections in all, 3 per host: enough to be quick, few enough that nobody throttles us.
const queue = [];
const busy = new Map();
const missing = [];
const gone = [];
const unreadable = [];
const later = [];
let found = 0;
function judge(url, r) {
  const uses = byUrl.get(url);
  const location = `${url}  (${uses.map((u) => u.page).join(', ')})`;
  if (r.status === 404 || r.status === 410) gone.push(location);
  else if (r.error === 'ENOTFOUND') unreadable.push(`DNS lookup failed: ${location}`);
  else if (r.status === 0 || r.status === 429 || r.status >= 500) later.push(`${r.status || r.error} ${url}`);
  else if (r.status < 200 || r.status >= 300) unreadable.push(`HTTP ${r.status} ${location}`);
  else {
    const text = normalize(r.text);
    // A short answer can be legitimate. Require all its quotes before accepting it.
    if (r.text.split(/\s+/).length < 60 && !uses.every((u) => u.quotes.every((q) => text.includes(normalize(q))))) {
      unreadable.push(`${r.error ?? 'nearly empty'} ${location}`);
      return;
    }
    for (const u of uses) for (const q of u.quotes) text.includes(normalize(q)) ? found++ : missing.push(`${u.page}: "${q}"\n        ${url}`);
  }
}
async function worker() {
  while (queue.length) {
    const i = queue.findIndex((u) => (busy.get(new URL(u).host) ?? 0) < 3);
    if (i < 0) {
      await new Promise((r) => setTimeout(r, 100));
      continue;
    }
    const [url] = queue.splice(i, 1);
    const { host } = new URL(url);
    busy.set(host, (busy.get(host) ?? 0) + 1);
    const r = await readSource(url);
    busy.set(host, busy.get(host) - 1);
    judge(url, r);
  }
}
// Classify once so an entry expiring mid-run cannot fall between both passes.
for (const url of byUrl.keys()) {
  if (isCached(url)) judge(url, await readSource(url));
  else queue.push(url);
}
await Promise.all(Array.from({ length: 24 }, worker));
for (const m of missing) console.log('NOT FOUND ', m);
for (const g of gone) console.log('GONE      ', g);
for (const u of unreadable) console.log('UNREADABLE', u);
for (const u of later) console.log('try again ', u);
const pageLabel = wanted.length === 1 ? 'page' : 'pages';
const sourceLabel = byUrl.size === 1 ? 'source' : 'sources';
console.log(`${wanted.length} proven ${pageLabel}, ${byUrl.size} ${sourceLabel}: ${found} quotes found, ${missing.length} not found, ${gone.length} sources gone, ${unreadable.length} unreadable, ${later.length} to try again`);
process.exitCode = missing.length || gone.length || unreadable.length ? 1 : 0; // process.exit() here crashes Node on Windows while sockets close
