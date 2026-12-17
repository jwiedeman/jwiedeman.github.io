/**
 * One-time import of the old OpsBlu docs into docs/. Usage:
 *   node scripts/docs/import-opsblu.mjs <old docs dir> <staging dir>
 * Writes pages straight to docs/ and, for each site builder, a staging file with whatever its
 * GA/GTM/Meta pages said that few other builders' pages said.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { stringify } from 'yaml';
import { parseDoc } from '../../src/lib/docs.mjs';
import { B, CONCEPTS, AREA, TOOL, STD, EXTRA } from './import-map.mjs';

const [SRC, STAGE] = process.argv.slice(2);
const OUT = 'docs';
// _book.yaml files are written last, so a run that died partway can simply be repeated.
if (existsSync(join(OUT, 'google-analytics/_book.yaml'))) throw new Error('docs/ already has content; refusing to overwrite it');

const walk = (d, p = '') =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name), `${p}${e.name}/`) : /\.mdx?$/.test(e.name) ? [p + e.name] : []
  );
const files = new Map(walk(SRC).map((f) => [f.replace(/\.mdx?$/, ''), f]));
const load = (old) =>
  parseDoc(
    readFileSync(join(SRC, files.get(old)), 'utf8')
      .replace(/^\uFEFF/, '')
      // Some old titles contain an unquoted "word: word", which is not valid YAML.
      .replace(/^(title|description): (?!["'>|])(.*: .*)$/gm, (_, k, v) => `${k}: ${JSON.stringify(v)}`),
    old
  );
const conceptOf = (area, name) => `concepts/${area === 'compliance' ? 'compliance' : area === 'issues' ? AREA[name] ?? 'tracking' : { seo: 'seo', performance: 'web-performance' }[name] ?? 'tracking'}`;

/** { id, title?, order? } for direct pages, { stage, tool } for integration pages, null to drop. */
function place(old) {
  if (EXTRA[old]) return { id: EXTRA[old] };
  const [area, name, ...restParts] = old.split('/');
  const rest = restParts.join('/');
  if (['analytics-platforms', 'ad-platforms', 'website-platforms'].includes(area) && B[name]) {
    const b = B[name];
    if (rest === 'index') return { id: b.id, title: b.name };
    if (rest.startsWith('integrations/')) return { stage: b.id, tool: TOOL[restParts[1]] };
    const s = STD[rest];
    if (s) return { id: `${b.id}/${s[0]}`, title: s[1], order: s[2] };
    if (/^troubleshooting\/(tracking|performance)\/index$/.test(rest)) return null; // pure link lists
    const shelf = rest.startsWith('troubleshooting/') ? 'troubleshoot' : rest.startsWith('setup-and-implementation/') ? 'setup' : 'reference';
    return { id: `${b.id}/${shelf}/${restParts.at(-1)}` };
  }
  const leaf = old.split('/').at(-1);
  if (leaf === 'index' || !['compliance', 'issues', 'learning'].includes(area)) return null;
  return { id: `${conceptOf(area, name)}/${leaf.replace(/-compliance$/, '')}` };
}

const map = new Map();
const taken = new Set();
for (const old of files.keys()) {
  const p = place(old);
  if (p?.id) {
    const base = p.id;
    for (let n = 2; taken.has(p.id); n++) p.id = `${base}-${n}`;
    taken.add(p.id);
  }
  map.set(old, p);
}

/** New doc id for an old link, '' when it has no equivalent, null when it is not ours to touch. */
function linkTo(target, from) {
  const raw = target.split('#')[0]; // anchors are dropped: headings are about to change
  let path = raw.startsWith('/documentation/') ? raw.slice(15) : raw.startsWith('.') ? posix.join(posix.dirname(from), raw) : null;
  if (path === null) return null;
  path = path.replace(/\/$/, '').replace(/\.mdx?$/, '');
  const p = map.get(path) ?? map.get(`${path}/index`);
  if (p?.id) return p.id;
  if (p?.stage) return p.tool ? `${p.tool}/setup/install` : p.stage;
  const [area, name] = path.split('/');
  if (B[name]) return B[name].id;
  return ['compliance', 'issues', 'learning'].includes(area) ? conceptOf(area, name) : '';
}
const relink = (body, from) =>
  body.replace(/(?<!!)\[([^\]\n]+)\]\(((?:\/documentation\/|\.\.?\/)[^)\s]*)\)/g, (all, text, target) => {
    const to = linkTo(target, from);
    return to === null ? all : to ? `[${text}](doc:${to})` : text;
  });

/** Blank-line blocks, never splitting a code fence. */
function blocks(body) {
  const out = [];
  let cur = [];
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!line.trim() && !fence) {
      if (cur.length) out.push(cur.join('\n'));
      cur = [];
    } else cur.push(line);
  }
  if (cur.length) out.push(cur.join('\n'));
  return out;
}
const names = Object.fromEntries(Object.entries(B).map(([old, b]) => [old, [old, b.name, b.id, ...b.aliases].sort((x, y) => y.length - x.length)]));
/** Block text with the platform's own name blanked out, so copies match across platforms. */
function norm(block, old) {
  let t = block.toLowerCase();
  for (const n of names[old]) t = t.replaceAll(n.toLowerCase(), '§');
  return t.replace(/\]\([^)]*\)/g, ']').replace(/[^a-z0-9§]+/g, ' ').trim();
}
const HEADING = /^(#{1,6}) [^\n]*$/;

const counts = new Map();
const cache = new Map();
for (const old of files.keys()) {
  const [area, name] = old.split('/');
  if (area !== 'website-platforms' || !B[name]) continue;
  const doc = load(old);
  doc.blocks = blocks(doc.body);
  cache.set(old, doc);
  for (const b of doc.blocks) {
    const key = norm(b, name);
    if (!counts.has(key)) counts.set(key, new Set());
    counts.get(key).add(name);
  }
}
/** Drop blocks that 4+ builders share, then headings left with nothing under them. */
function unique(list, name) {
  const kept = list.filter((b) => HEADING.test(b) || (counts.get(norm(b, name))?.size ?? 0) < 4);
  const out = [];
  for (let i = kept.length - 1; i >= 0; i--) {
    const h = HEADING.exec(kept[i]);
    const next = out[0] && HEADING.exec(out[0]);
    if (h && (!out[0] || (next && next[1].length <= h[1].length))) continue;
    out.unshift(kept[i]);
  }
  return out.join('\n\n');
}

/** The old generator cut long descriptions at a fixed length and added a full stop. */
function summaryOf(d) {
  const s = String(d ?? '').replace(/\s+/g, ' ').trim();
  const sentences = s.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  return s.length > 140 && sentences.length > 1 ? sentences.slice(0, -1).join('').trim() : s;
}
const write = (file, text) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const wc = (s) => (s.match(/\S+/g) ?? []).length;

const stage = new Map();
const thin = new Set();
const bookIds = new Set(Object.values(B).map((b) => b.id));
const stat = { pages: 0, staged: 0, skipped: 0, thin: 0, wordsIn: 0, wordsOut: 0 };
for (const [old, p] of map) {
  const doc = cache.get(old) ?? load(old);
  const name = old.split('/')[1];
  stat.wordsIn += wc(doc.body);
  if (!p) {
    stat.skipped++;
    continue;
  }
  if (p.stage) {
    stat.staged++;
    const body = unique(doc.blocks, name);
    if (wc(body) > 15) stage.set(p.stage, [...(stage.get(p.stage) ?? []), `<!-- SOURCE ${old.split('/').slice(2).join('/')} -->\n\n${body}`]);
    continue;
  }
  const isIndex = bookIds.has(p.id);
  let body = doc.blocks && !isIndex ? unique(doc.blocks, name) : doc.body.trim();
  if (doc.blocks && !isIndex && wc(body) < 80) {
    stat.thin++;
    thin.add(p.id);
    continue;
  }
  body = relink(body.replace(/^# [^\n]+\n+/, ''), old);
  const fm = {
    title: p.title ?? String(doc.data.sidebar?.label ?? doc.data.title).trim(),
    summary: summaryOf(doc.data.description),
    status: 'imported',
    ...(p.order && { order: p.order }),
  };
  write(isIndex ? `${OUT}/${p.id}/index.md` : `${OUT}/${p.id}.md`, `---\n${stringify(fm, { lineWidth: 0 })}---\n\n${body}\n`);
  stat.pages++;
  stat.wordsOut += wc(body);
}

// Pages that were nothing but boilerplate are gone: point their links at the platform instead.
for (const f of walk(OUT)) {
  const t = readFileSync(join(OUT, f), 'utf8');
  const n = t.replace(/\(doc:([^)#]+)\)/g, (all, id) => (thin.has(id) ? `(doc:${id.split('/')[0]})` : all));
  if (n !== t) writeFileSync(join(OUT, f), n);
}
for (const b of Object.values(B)) {
  const index = `${OUT}/${b.id}/index.md`;
  const summary = existsSync(index) ? parseDoc(readFileSync(index, 'utf8')).data.summary : b.name;
  write(`${OUT}/${b.id}/_book.yaml`, stringify({ name: b.name, category: b.category, status: 'active', ...(b.aliases.length && { aliases: b.aliases }), summary, facts: {} }, { lineWidth: 0 }));
}
for (const [id, [name, summary]] of Object.entries(CONCEPTS)) {
  write(`${OUT}/concepts/${id}/_book.yaml`, stringify({ name, category: 'concept', summary }));
}
for (const [id, parts] of stage) write(join(STAGE, `${id}.md`), `${parts.join('\n\n')}\n`);
console.log(stat);
console.log(`staging: ${stage.size} builders, ${[...stage.values()].reduce((n, parts) => n + wc(parts.join(' ')), 0)} words`);
