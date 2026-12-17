import { getDocs } from '../../lib/docs.mjs';

/** Title index for search (see src/scripts/docs-titles.ts): [book id, name, aliases, [[page path, title], ...]] */
export function GET() {
  const books = [...getDocs().books.values()].map((b) => [b.id, b.name, b.aliases ?? [], b.pages.map((p) => [p.rel === 'index' ? '' : p.rel, p.title])]);
  return new Response(JSON.stringify(books), { headers: { 'Content-Type': 'application/json' } });
}
