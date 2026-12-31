/**
 * Documentation engine. Plain JS so the Astro pages and scripts/docs/check.mjs share it.
 *
 * docs/<book>/_book.yaml          facts about one platform (or one concept area)
 * docs/<book>/index.md            overview
 * docs/<book>/<shelf>/<page>.md   one question per page
 * docs/<builder>/with/<tool>.md   only what is different about the two together
 * docs/concepts/<area>/...        ideas shared by many platforms
 *
 * In Markdown: [text](doc:shopify/setup/add-scripts#anchor) links by id, and
 * [[fact:google-analytics#measurement_id_path]] prints a fact from _book.yaml.
 * Either one pointing at nothing throws, which fails the build.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { markdownToHtml } from 'satteri';
import Slugger from 'github-slugger';

export const DOCS_DIR = resolve(process.env.DOCS_DIR ?? 'docs');

export const SHELVES = [
  ['setup', 'Set up'],
  ['use', 'Use'],
  ['admin', 'Administer'],
  ['with', 'Works with'],
  ['troubleshoot', 'Troubleshoot'],
  ['reference', 'Reference'],
  ['history', 'History'],
];
/** Concept areas hold a flat list of topics instead of platform shelves. */
export const CONCEPT_SHELF = 'topics';

export const CATEGORIES = {
  analytics: 'Analytics',
  'tag-management': 'Tag management and data routing',
  'session-replay': 'Session replay and heatmaps',
  advertising: 'Advertising',
  ecommerce: 'Ecommerce',
  cms: 'Content management',
  'headless-cms': 'Headless CMS',
  'site-builder': 'Site builders',
  'enterprise-dxp': 'Enterprise suites',
  concept: 'Concepts',
};
export const STATUSES = ['active', 'sunset', 'dead'];

export function parseDoc(raw, where = 'document') {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) throw new Error(`${where}: missing frontmatter`);
  try {
    return { data: parseYaml(m[1]) ?? {}, body: raw.slice(m[0].length) };
  } catch (e) {
    throw new Error(`${where}: bad frontmatter: ${e.message}`);
  }
}

function findBooks(dir, prefix = '') {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const id = prefix + e.name;
    const path = join(dir, e.name);
    if (existsSync(join(path, '_book.yaml'))) out.push({ id, path });
    else out.push(...findBooks(path, `${id}/`));
  }
  return out;
}

function findPages(dir, prefix = '') {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...findPages(join(dir, e.name), `${prefix}${e.name}/`));
    else if (e.name.endsWith('.md')) out.push({ rel: prefix + e.name.slice(0, -3), path: join(dir, e.name) });
  }
  return out;
}

function build() {
  const books = new Map();
  const pages = new Map();
  for (const { id, path } of findBooks(DOCS_DIR)) {
    // A file that cannot be read carries its error: its own page fails (and so does a build), the rest still work.
    let meta;
    let error;
    try {
      meta = parseYaml(readFileSync(join(path, '_book.yaml'), 'utf8')) ?? {};
    } catch (e) {
      error = `docs/${id}/_book.yaml: ${e.message}`;
      meta = { name: id, category: 'cms', summary: '' };
    }
    const book = { error, status: 'active', facts: {}, ...meta, id, kind: id.startsWith('concepts/') ? 'concept' : 'platform', pages: [] };
    books.set(id, book);
    for (const f of findPages(path)) {
      const pid = f.rel === 'index' ? id : `${id}/${f.rel}`;
      let data;
      let links = [];
      try {
        const doc = parseDoc(readFileSync(f.path, 'utf8'), `docs/${id}/${f.rel}.md`);
        data = doc.data;
        links = [...new Set([...doc.body.matchAll(/\(doc:([^)#]+?)\/?(?:#[^)]*)?\)/g)].map((m) => m[1]))];
      } catch (e) {
        data = { title: f.rel, summary: '', status: 'imported', error: e.message };
      }
      const shelf = f.rel === 'index' ? '' : f.rel.includes('/') ? f.rel.split('/')[0] : CONCEPT_SHELF;
      const page = { id: pid, book: id, rel: f.rel, shelf, path: f.path, links, ...data, sources: (data.sources ?? []).map((s) => (typeof s === 'string' ? { url: s, quotes: [] } : { ...s, quotes: s.quotes ?? [] })) };
      pages.set(pid, page);
      book.pages.push(page);
    }
    book.pages.sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || String(a.title).localeCompare(String(b.title)));
  }
  // Pairs live under the builder; index them from the tool's side too.
  const pairsByTool = new Map();
  for (const p of pages.values()) {
    if (p.shelf !== 'with') continue;
    const tool = p.rel.slice('with/'.length);
    if (!pairsByTool.has(tool)) pairsByTool.set(tool, []);
    pairsByTool.get(tool).push(p);
  }
  const predecessors = new Map();
  for (const b of books.values()) if (b.successor) predecessors.set(b.successor, [...(predecessors.get(b.successor) ?? []), b.id]);
  const backlinks = new Map();
  for (const p of pages.values()) for (const to of p.links) backlinks.set(to, [...(backlinks.get(to) ?? []), p]);
  return { books, pages, pairsByTool, predecessors, backlinks, terms: buildTerms(books, pages) };
}

/** docs/_moved.yaml: `old/page/id: new/page/id` for merged, renamed and removed pages. Returns Astro redirects. */
export function movedDocs() {
  const file = join(DOCS_DIR, '_moved.yaml');
  const moved = existsSync(file) ? (parseYaml(readFileSync(file, 'utf8')) ?? {}) : {};
  const { pages } = getDocs();
  return Object.fromEntries(
    Object.entries(moved).map(([from, to]) => {
      if (pages.has(from)) throw new Error(`docs/_moved.yaml: "${from}" still exists`);
      if (!pages.has(String(to).split('#')[0])) throw new Error(`docs/_moved.yaml: "${from}" points to missing doc "${to}"`);
      const [id, hash] = to.split('#');
      return [`/docs/${from}`, docUrl(id) + (hash ? `#${hash}` : '')];
    }),
  );
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Every phrase that links itself: platform names and aliases, and the `terms` of concept pages. */
function buildTerms(books, pages) {
  const targets = new Map();
  for (const b of books.values()) {
    if (b.kind !== 'platform') continue;
    // `autolink: false` is for names that are also ordinary words (Segment, Ghost, Heap).
    for (const t of [...(b.autolink === false ? [] : [b.name]), ...(b.aliases ?? [])]) if (t.length > 2) targets.set(escapeHtml(t), b.id);
  }
  for (const p of pages.values()) for (const t of p.terms ?? []) targets.set(escapeHtml(t), p.id);
  const all = [...targets.keys()].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  return { targets, pattern: all.length ? new RegExp(`(?<![\\w/-])(?:${all.join('|')})(?![\\w-])`, 'g') : null };
}

/** Link the first mention of each term on a page, outside code, headings and existing links. */
function autolink(html, page) {
  const { books, terms } = getDocs();
  if (!terms.pattern) return html;
  const used = new Set([page.id, page.book, ...page.links, ...page.links.map((l) => l.split('/')[0]), ...lineage(books.get(page.book)).map((b) => b.id)]);
  if (page.shelf === 'with') used.add(page.rel.slice(5)); // the tool this page is about
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      const tag = /^<(\/?)(a|code|pre|h[1-6])\b/.exec(part);
      if (tag) skip += tag[1] ? -1 : 1;
      if (skip || part[0] === '<') return part;
      return part.replace(terms.pattern, (text) => {
        const id = terms.targets.get(text);
        if (used.has(id)) return text;
        used.add(id);
        return `<a href="${docUrl(id)}">${text}</a>`;
      });
    })
    .join('');
}

/** Turn [^2] into a link to the second source, outside code. */
function citations(html, page, where) {
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      const tag = /^<(\/?)(code|pre)\b/.exec(part);
      if (tag) skip += tag[1] ? -1 : 1;
      if (skip || part[0] === '<') return part;
      // The word joiner keeps a marker on the same line as the word before it.
      return part.replace(/\s*\[\^(\d+)\]/g, (_, n) => {
        if (!page.sources[n - 1]) throw new Error(`${where}: [^${n}] has no matching source`);
        return `\u2060<sup class="doc-cite" data-pagefind-ignore><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`;
      });
    })
    .join('');
}

/** Cached index. The dev server clears globalThis.__docs when a file in docs/ changes. */
export function getDocs() {
  return (globalThis.__docs ??= build());
}

export const docUrl = (id) => `/docs/${id}/`;

export function resolveDocLink(target, where) {
  const [id, hash] = target.split('#');
  const { pages, books } = getDocs();
  const clean = id.replace(/\/$/, '');
  if (!pages.has(clean) && !books.has(clean)) throw new Error(`${where}: link to missing doc "${clean}"`);
  return docUrl(clean) + (hash ? `#${hash}` : '');
}

export function resolveFact(ref, where) {
  const [bookId, key] = ref.split('#');
  const fact = getDocs().books.get(bookId)?.facts?.[key];
  const value = fact && typeof fact === 'object' ? fact.value : fact;
  if (value === undefined || value === null) throw new Error(`${where}: missing fact "${ref}"`);
  return String(value);
}

const FACT = /\[\[fact:([a-z0-9/_.-]+#[a-z0-9_]+)\]\]/gi;
export const CITE = /\[\^(\d+)\]/g;
const DOC_LINK = /href="doc:([^"]+)"/g;

/** A page's Markdown with its facts filled in. */
export function docSource(page) {
  const where = `docs/${page.book}/${page.rel}.md`;
  const { body } = parseDoc(readFileSync(page.path, 'utf8'), where);
  return body.replace(FACT, (_, ref) => resolveFact(ref, where));
}

export function renderDoc(page) {
  const where = `docs/${page.book}/${page.rel}.md`;
  const problem = page.error ?? getDocs().books.get(page.book).error;
  if (problem) throw new Error(problem);
  const slugger = new Slugger();
  const headings = [];
  const { html } = markdownToHtml(docSource(page), {
    features: { smartPunctuation: false },
    hastPlugins: [
      {
        name: 'docs',
        element: {
          filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
          visit(node, ctx) {
            const text = ctx.textContent(node);
            const slug = slugger.slug(text);
            headings.push({ depth: Number(node.tagName[1]), slug, text });
            ctx.setProperty(node, 'id', slug);
          },
        },
      },
    ],
  });
  return {
    headings,
    html: citations(autolink(html, page), page, where)
      .replace(DOC_LINK, (_, target) => `href="${resolveDocLink(target, where)}"`)
      .replace(/<(h[23]) id="([^"]+)">([\s\S]*?)<\/\1>/g, (_, h, slug, text) => `<${h} id="${slug}">${text}<a class="doc-anchor" href="#${slug}" aria-label="Link to this section" data-pagefind-ignore>#</a></${h}>`)
      .replace(/<table>/g, '<div class="doc-table"><table>')
      .replace(/<\/table>/g, '</table></div>'),
  };
}

/** Shelves that have pages, in reading order. */
export function shelvesOf(book) {
  if (book.kind === 'concept') {
    const groups = book.groups ?? [];
    const rest = book.pages.filter((p) => p.shelf === CONCEPT_SHELF && !groups.includes(p.group));
    return [...groups.map((g) => ({ id: g, label: g, pages: book.pages.filter((p) => p.group === g) })), { id: CONCEPT_SHELF, label: 'More', pages: rest }].filter((s) => s.pages.length > 0);
  }
  const order = SHELVES;
  return order
    .map(([id, label]) => ({ id, label, pages: book.pages.filter((p) => p.shelf === id) }))
    .filter((s) => s.pages.length > 0);
}

/** The pages before and after this one, reading the book front to back. */
export function neighbors(page) {
  const { books, pages } = getDocs();
  const book = books.get(page.book);
  const all = [pages.get(book.id), ...shelvesOf(book).flatMap((s) => s.pages)].filter(Boolean);
  const i = all.findIndex((p) => p.id === page.id);
  return { prev: all[i - 1], next: all[i + 1] };
}

/** The same page in other books of this category: "Add a user" in Hotjar, Matomo, Heap... */
export function elsewhere(page) {
  const { books, pages } = getDocs();
  const book = books.get(page.book);
  if (book.kind === 'concept' || page.rel === 'index' || page.shelf === 'with') return [];
  return [...books.values()]
    .filter((b) => b.id !== book.id && b.category === book.category && pages.has(`${b.id}/${page.rel}`))
    .map((b) => ({ name: b.name, page: pages.get(`${b.id}/${page.rel}`) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Oldest to newest, e.g. urchin -> universal-analytics -> google-analytics. */
export function lineage(book) {
  const { books, predecessors } = getDocs();
  const chain = [book];
  for (let p; (p = predecessors.get(chain[0].id)?.[0]) && !chain.some((b) => b.id === p); ) chain.unshift(books.get(p));
  for (let b = book; b?.successor && books.has(b.successor) && !chain.some((c) => c.id === b.successor); ) {
    b = books.get(b.successor);
    chain.push(b);
  }
  return chain.length > 1 ? chain : [];
}
