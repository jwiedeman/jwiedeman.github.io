import { getDocs, docUrl, CATEGORIES } from '../../lib/docs.mjs';

/** Index of every book for AI readers; each book has its own llms.txt with its pages. */
export function GET({ site }: { site: URL }) {
  const books = [...getDocs().books.values()].sort((a, b) => a.name.localeCompare(b.name));
  const out = ['# Platform documentation', ''];
  for (const [id, label] of Object.entries(CATEGORIES)) {
    const group = books.filter((b) => b.category === id);
    if (group.length) out.push(`## ${label}`, '', ...group.map((b) => `- [${b.name}](${new URL(`${docUrl(b.id)}llms.txt`, site)}): ${b.summary}`), '');
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
