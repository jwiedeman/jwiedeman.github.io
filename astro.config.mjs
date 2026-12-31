import { createReadStream, existsSync, readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { defineConfig } from 'astro/config';
import discovery from './scripts/discovery.mjs';
import { DOCS_DIR, movedDocs } from './src/lib/docs.mjs';

/** Dev only: reload on docs/ edits, and serve the last build's search index. */
const docsDev = {
  name: 'docs-dev',
  configureServer(server) {
    server.watcher.add(DOCS_DIR);
    let pending;
    server.watcher.on('all', (event, file) => {
      if (!resolve(file).startsWith(DOCS_DIR + sep)) return;
      globalThis.__docs = undefined;
      // Astro keeps the list of pages until the route file changes, so new pages would 404 in dev.
      if (event === 'add' || event === 'unlink') {
        clearTimeout(pending);
        pending = setTimeout(() => server.watcher.emit('change', resolve('src/pages/docs/[...id].astro')), 300);
      }
      server.ws.send({ type: 'full-reload' });
    });
    const index = resolve('dist/pagefind');
    server.middlewares.use('/pagefind', (req, res, next) => {
      const file = join(index, decodeURIComponent(req.url.split('?')[0]));
      if (!file.startsWith(index + sep) || !existsSync(file)) return next();
      if (file.endsWith('.js')) res.setHeader('Content-Type', 'text/javascript');
      else if (file.endsWith('.wasm')) res.setHeader('Content-Type', 'application/wasm');
      createReadStream(file).on('error', next).pipe(res);
    });
  },
};

/** The Marketing section became the Index: /lab/marketing/... now lives at /lab/index/... */
const movedIndex = Object.fromEntries([
  ['/lab/marketing', '/lab/index/'],
  ...readdirSync('src/pages/lab/index', { recursive: true })
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replaceAll('\\', '/').slice(0, -3))
    .map((id) => [`/lab/marketing/${id}`, `/lab/index/${id}/`]),
]);

export default defineConfig({
  site: 'https://jfwiedeman.com',
  prefetch: true,
  integrations: [discovery()],
  // Renamed pages keep their old URLs working.
  redirects: {
    '/lab/analytics/ga4-sandbox': '/lab/analytics/ga4-spec/',
    ...movedIndex,
    ...movedDocs(),
  },
  vite: { plugins: [docsDev] }
});
