/**
 * Fast docs check, no site build: node scripts/docs/check.mjs [book ...] [--all]
 * Errors fail. Warnings are the cleanup list.
 */
import { readFileSync, existsSync } from 'node:fs';
import { getDocs, renderDoc, parseDoc, SHELVES, CATEGORIES, STATUSES, CITE } from '../../src/lib/docs.mjs';

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
const { books, pages } = getDocs();
const errors = only.filter((id) => !books.has(id)).map((id) => `no book called ${id}`);
const warnings = [];
const shelfIds = new Set(SHELVES.map(([id]) => id));
const anchors = new Map(); // page id -> heading slugs
const slugsOf = (p) => {
  if (!anchors.has(p.id)) anchors.set(p.id, new Set(renderDoc(p).headings.map((h) => h.slug)));
  return anchors.get(p.id);
};
const inScope = (book) => !only.length || only.includes(book);

for (const b of books.values()) {
  if (!inScope(b.id)) continue;
  const where = `docs/${b.id}/_book.yaml`;
  if (b.error) errors.push(b.error);
  for (const k of ['name', 'category', 'summary']) if (!b[k]) errors.push(`${where}: missing ${k}`);
  if (b.category && !CATEGORIES[b.category]) errors.push(`${where}: unknown category ${b.category}`);
  if (!STATUSES.includes(b.status)) errors.push(`${where}: unknown status ${b.status}`);
  if (b.successor && !books.has(b.successor)) errors.push(`${where}: successor ${b.successor} does not exist`);
  if (b.kind === 'platform' && !pages.has(b.id)) errors.push(`docs/${b.id}: missing index.md`);
}

const seen = new Map(); // passage -> pages using it, to spot copy-paste between platforms
for (const p of pages.values()) {
  const where = `docs/${p.book}/${p.rel}.md`;
  if (p.error) {
    if (inScope(p.book)) errors.push(p.error);
    continue;
  }
  if (!existsSync(p.path)) continue; // removed while the check ran (another editor at work)
  const { body } = parseDoc(readFileSync(p.path, 'utf8'), where);
  for (const block of body.split(/\n\s*\n/)) {
    const key = block.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (key.length > 160) seen.set(key, [...(seen.get(key) ?? []), p]);
  }
  if (!inScope(p.book)) {
    // Pages elsewhere that link into the books being checked, so removing or renaming a page cannot pass unnoticed.
    for (const to of p.links) {
      if (inScope(to.split('/')[0]) && !pages.has(to) && !books.has(to)) errors.push(`${where}: link to missing doc "${to}" (in another book)`);
    }
    continue;
  }
  for (const k of ['title', 'summary', 'status']) if (!p[k]) errors.push(`${where}: missing ${k}`);
  if (!['imported', 'reviewed', 'proven'].includes(p.status)) errors.push(`${where}: status must be imported, reviewed or proven`);
  if (p.status !== 'imported' && (!p.checked || !p.sources.length)) errors.push(`${where}: ${p.status} pages need checked and sources`);
  if (p.status === 'proven') {
    const used = new Set([...body.matchAll(CITE)].map((m) => Number(m[1])));
    p.sources.forEach((s, i) => {
      if (!used.has(i + 1)) errors.push(`${where}: source ${i + 1} is never cited`);
      if (!s.quotes.length) errors.push(`${where}: source ${i + 1} has no quotes`);
      for (const q of s.quotes) if (String(q).length < 12 || String(q).length > 300) errors.push(`${where}: source ${i + 1} quote must be 12 to 300 characters`);
    });
  }
  if (p.recheck && new Date(p.recheck) <= new Date()) warnings.push(`${where}: recheck was due ${new Date(p.recheck).toISOString().slice(0, 10)}`);
  const depth = p.rel.split('/').length;
  const shelved = books.get(p.book).kind === 'concept' ? depth === 1 : depth === 2 && shelfIds.has(p.shelf);
  if (p.rel !== 'index' && !shelved) errors.push(`${where}: must sit directly on one shelf (${[...shelfIds].join(', ')})`);
  if (p.shelf === 'with' && !books.has(p.rel.slice(5))) errors.push(`${where}: no platform called ${p.rel.slice(5)}`);
  try {
    slugsOf(p);
    for (const [, id, hash] of body.matchAll(/\(doc:([^)#]+)#([^)]+)\)/g)) {
      const target = pages.get(id.replace(/\/$/, ''));
      if (target && !slugsOf(target).has(hash)) errors.push(`${where}: no heading #${hash} on ${id}`);
    }
  } catch (e) {
    errors.push(e.message);
  }
  if (/opsblu/i.test(body)) warnings.push(`${where}: mentions OpsBlu`);
  if (p.rel !== 'index' && (body.match(/\S+/g) ?? []).length < 80) warnings.push(`${where}: under 80 words`);
}

let copies = 0;
for (const [key, users] of seen) {
  const owners = [...new Set(users.map((p) => p.book))];
  if (owners.length < 4) continue;
  copies++;
  if (users.some((p) => inScope(p.book))) warnings.push(`same passage on ${owners.length} platforms (${owners.slice(0, 4).join(', ')}): "${key.slice(0, 70)}"`);
}

const scoped = [...pages.values()].filter((p) => inScope(p.book));
for (const w of warnings.slice(0, args.includes('--all') ? Infinity : 40)) console.log('warn ', w);
for (const e of errors.slice(0, 100)) console.log('ERROR', e);
console.log(`${scoped.length} pages, ${scoped.filter((p) => p.status === 'reviewed').length} reviewed, ${scoped.filter((p) => p.status === 'proven').length} proven, ${errors.length} errors, ${warnings.length} warnings, ${copies} shared passages site-wide`);
process.exit(errors.length ? 1 : 0);
