import { getDocs, docUrl, CATEGORIES } from '../lib/docs.mjs';

export function GET({ site }) {
  const { books } = getDocs();
  const lines = [
    '# Joshua Franklin Wiedeman',
    '',
    '> Independent documentation for analytics, advertising and website platforms. Each guide lists its sources and review date when available.',
    '',
    `Every page has a plain Markdown copy: add index.md to its URL. How the docs are checked: ${new URL('/docs/how-we-verify/', site)}`,
    '',
    '## Site',
    '',
    ...['Work', 'Lab', 'Docs', 'Blog', 'About'].map(name => `- [${name}](${new URL('/' + name.toLowerCase() + '/', site)})`),
  ];
  const sorted = [...books.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'));
  for (const [id, label] of Object.entries(CATEGORIES)) {
    const group = sorted.filter(book => book.category === id);
    if (!group.length) continue;
    lines.push('', '## ' + label, '');
    for (const book of group) {
      const status = book.status === 'dead' ? 'retired' : book.status === 'sunset' ? 'being phased out' : '';
      const note = [status, ...(book.aliases ?? [])].filter(Boolean).join(', ');
      lines.push(`- [${book.name}](${new URL(docUrl(book.id), site)})${note ? ' (' + note + ')' : ''}`);
    }
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
