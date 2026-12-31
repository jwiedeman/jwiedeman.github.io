/**
 * Industry terms for /lab/index/, read from src/data/index/*.yaml (format: the README there).
 * Plain JS so the page and scripts/check-index-terms.mjs share one set of rules.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { slug } from 'github-slugger';
import { docUrl, getDocs } from './docs.mjs';

export const TERMS_DIR = resolve(process.env.INDEX_TERMS_DIR ?? 'src/data/index');
const TACTICS_DIR = resolve('src/pages/lab/index');

export const FIELDS = ['Advertising', 'Analytics', 'Data', 'Privacy', 'SEO', 'Web', 'Ecommerce', 'Email', 'Brand', 'Mobile', 'Sales'];
export const MAX_WORDS = 60;
const KEYS = new Set(['term', 'short', 'aka', 'covers', 'field', 'def', 'formula', 'docs', 'see']);

// aka: other names for the same thing. covers: related names the entry explains, such as MRR under ARR.
const list = (v) => (v === undefined || v === null ? [] : (Array.isArray(v) ? v : [v]).map((x) => String(x).trim()));
const text = (v) => (v === undefined || v === null ? '' : String(v).trim());

/** Returns { terms, errors, warnings }. Never throws, so one bad file cannot hide the other problems. */
export function readTerms() {
  const errors = [];
  const warnings = [];
  const terms = [];
  const bySlug = new Map();
  // Tactic modules own their anchors (#paid-media), so a term with the same slug gets "-term" added.
  const reserved = new Set(readdirSync(TACTICS_DIR, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name));
  const files = existsSync(TERMS_DIR) ? readdirSync(TERMS_DIR).filter((f) => /\.ya?ml$/.test(f)).sort() : [];

  for (const file of files) {
    let rows;
    try {
      rows = parseYaml(readFileSync(join(TERMS_DIR, file), 'utf8')) ?? [];
    } catch (e) {
      errors.push(`${file}: ${e.message}`);
      continue;
    }
    if (!Array.isArray(rows)) {
      errors.push(`${file}: must be a list of terms`);
      continue;
    }
    rows.forEach((row, i) => {
      if (!row || typeof row !== 'object' || !text(row.term)) {
        errors.push(`${file}: entry ${i + 1} has no term`);
        return;
      }
      const t = {
        term: text(row.term),
        short: text(row.short),
        aka: list(row.aka),
        covers: list(row.covers),
        field: text(row.field),
        def: text(row.def).replace(/\s+/g, ' '),
        formula: text(row.formula),
        docs: text(row.docs),
        see: list(row.see),
        file,
      };
      const where = `${file}: "${t.term}"`;
      for (const key of Object.keys(row)) if (!KEYS.has(key)) errors.push(`${where}: unknown key "${key}"`);
      if (!FIELDS.includes(t.field)) errors.push(`${where}: unknown field "${t.field}"`);
      const words = t.def ? t.def.split(' ').length : 0;
      if (!words) errors.push(`${where}: no definition`);
      if (words > MAX_WORDS) errors.push(`${where}: definition is ${words} words, the limit is ${MAX_WORDS}`);
      if (t.docs) {
        const { pages, books } = getDocs();
        const [id, hash] = t.docs.split('#');
        const doc = pages.get(id) ?? books.get(id);
        if (!doc) errors.push(`${where}: no docs page "${id}"`);
        else {
          t.docsUrl = docUrl(id) + (hash ? `#${hash}` : '');
          t.docsTitle = doc.title ?? doc.name;
        }
      }
      const base = slug(t.term);
      t.slug = reserved.has(base) ? `${base}-term` : base;
      const first = bySlug.get(t.slug);
      if (first) {
        errors.push(`${where}: duplicate of "${first.term}" in ${first.file}`);
        return;
      }
      bySlug.set(t.slug, t);
      terms.push(t);
    });
  }

  terms.sort((a, b) => a.term.localeCompare(b.term, 'en', { numeric: true, ignorePunctuation: true }));

  const byTerm = new Map(terms.map((t) => [t.term, t]));
  for (const t of terms) {
    t.related = [];
    for (const name of t.see) {
      const to = byTerm.get(name);
      if (to) t.related.push({ term: to.term, slug: to.slug });
      else errors.push(`${t.file}: "${t.term}": see "${name}" does not exist`);
    }
  }

  // Abbreviations are anchors too (#roas). A real term, a module, or an earlier claim wins.
  const taken = new Map([...reserved].map((r) => [r, null]));
  for (const t of terms) taken.set(t.slug, t);
  for (const t of terms) {
    if (!t.short) continue;
    const alias = slug(t.short);
    const owner = taken.get(alias);
    if (!alias || owner === t) continue;
    if (taken.has(alias)) warnings.push(`${t.file}: "${t.term}": #${alias} already opens "${owner?.term ?? `the ${alias} module`}"`);
    else {
      taken.set(alias, t);
      t.alias = alias;
    }
  }
  for (const t of terms) {
    for (const name of [...t.aka, ...t.covers]) {
      const other = bySlug.get(slug(name));
      if (other && other !== t) warnings.push(`${t.file}: "${t.term}": "${name}" is its own term in ${other.file}`);
    }
  }
  return { terms, errors, warnings };
}

/** For the page: throws on anything that is wrong, including a "see" link to a missing term. */
export function loadTerms() {
  const { terms, errors } = readTerms();
  if (errors.length) throw new Error(`Index terms:\n  ${errors.join('\n  ')}`);
  return terms;
}
