import { getDocs, docUrl, shelvesOf } from '../../../lib/docs.mjs';

export function getStaticPaths() {
  return [...getDocs().books.keys()].map((book) => ({ params: { book } }));
}

export function GET({ params, site }: { params: { book: string }; site: URL }) {
  const { books, pages } = getDocs();
  const book = books.get(params.book)!;
  const out = [`# ${book.name}`, '', `> ${book.summary}`, '', `- [Overview](${new URL(docUrl(book.id), site)})`, ''];
  for (const s of shelvesOf(book)) {
    out.push(`## ${s.label}`, '', ...s.pages.map((p) => `- [${p.title}](${new URL(docUrl(p.id), site)}): ${p.summary}`), '');
  }
  const facts = Object.entries(book.facts ?? {});
  if (facts.length) out.push('## Facts', '', ...facts.map(([k, f]) => `- ${k}: ${typeof f === 'object' ? f.value : f}`), '');
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
