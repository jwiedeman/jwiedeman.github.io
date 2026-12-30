/**
 * Finds docs pages by platform + title. Full-text ranking favors long pages that repeat the words,
 * so "add user google analytics" would bury the page that is literally that; this does not.
 */
type Entry = [id: string, name: string, aliases: string[], pages: [rel: string, title: string][]];
export interface TitleHit { url: string; title: string; platform: string }
export interface TitleMatch {
  hits: TitleHit[];
  /** The one platform the query names, if any, and the query without it. */
  platform?: string;
  rest: string;
}

const STOP = new Set('a an and can do does for from how i in is it my of on or the to what with your'.split(' '));
const stem = (w: string) => (w.length > 3 ? w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1') : w);
export const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)).map(stem);

export function matchTitles(index: Entry[], query: string, prefer?: string, limit = 6): TitleMatch {
  const q = [...new Set(words(query))];
  if (!q.length) return { hits: [], rest: query };
  // The last word may still be being typed.
  const has = (set: Set<string>, w: string) => set.has(w) || (w === q[q.length - 1] && w.length > 2 && [...set].some((x) => x.startsWith(w)));

  // A platform is named when every word of its name, or of an alias, is in the query. Longest name wins.
  const named = index
    .map(([id, name, aliases]) => {
      const forms = [name, id.split('/').pop()!, ...aliases].map(words).filter((f) => f.length && f.every((w) => q.includes(w)));
      return { name, used: forms.sort((a, b) => b.length - a.length)[0] ?? [] };
    })
    .filter((b) => b.used.length)
    .sort((a, b) => b.used.length - a.used.length);

  const scored: (TitleHit & { score: number })[] = [];
  const aliasesById = new Map(index.map(([id, , aliases]) => [id, aliases]));
  for (const [id, name, aliases, pages] of index) {
    const platform = new Set(words([name, id, ...aliases].join(' ')));
    for (const [rel, title] of pages) {
      const t = words(title);
      const own = new Set([...t, ...words(rel)]);
      // Only treat the tool's aliases as matches on the actual integration page.
      if (rel.startsWith('with/')) {
        for (const alias of aliasesById.get(rel.slice(5)) ?? []) {
          for (const word of words(alias)) own.add(word);
        }
      }
      // Expand task words locally. Keep the original query for Pagefind.
      if ((rel === 'admin/add-users' || rel === 'admin/remove-users') && q.some(w => ['invite', 'add', 'remove'].includes(w))) {
        for (const word of ['someone', 'person', 'member', 'teammate']) own.add(word);
        if (rel === 'admin/add-users') own.add('invite');
      }
      if (rel === 'admin/roles') own.add('permission');
      if (rel === 'reference/limits' && own.has('sampling') && q.includes('limit')) own.add('session');
      let inTitle = 0;
      if (!q.every((w) => (has(own, w) ? (inTitle++, true) : has(platform, w)))) continue;
      const covered = t.filter((w) => q.some((x) => w.startsWith(x))).length / (t.length || 1);
      const isNamed = named[0]?.name === name ? 2 : !named.length && name === prefer ? 1.5 : 0;
      scored.push({ url: `/docs/${id}/${rel ? `${rel}/` : ''}`, title: rel ? title : name, platform: name, score: inTitle / q.length + covered * 2 + isNamed });
    }
  }
  scored.sort((a, b) => b.score - a.score || a.url.length - b.url.length);
  // Two unrelated platforms in one query ("shopify google analytics") means neither should filter the results.
  const only = named.length && named.every((b) => b.used.every((w) => named[0].used.includes(w))) ? named[0] : undefined;
  return {
    hits: scored.slice(0, limit).map(({ score: _, ...hit }) => hit),
    platform: only?.name,
    rest: only ? query.split(/\s+/).filter((w) => words(w).some((x) => !only.used.includes(x))).join(' ') : query,
  };
}

let loading: Promise<Entry[]> | undefined;
export const loadTitles = () => (loading ??= fetch('/docs/titles.json').then((r) => (r.ok ? r.json() : [])).catch(() => []));
