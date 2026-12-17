---
title: Add scripts and tags
summary: Scripts go in the site's own layout; visual editing loads that same production site in an iframe, so check for the frame before loading anything.
status: reviewed
checked: 2026-12-16
sources:
  - https://tina.io/docs/contextual-editing/react
  - https://tina.io/docs/tinacloud/overview
  - https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/react.tsx
order: 1
---

Tina edits files in your repository and leaves the pages to your framework. Add scripts to the layout every page shares, for example `app/layout.tsx` in Next.js.

## Visual editing runs your scripts

The editor at `/admin` shows your real site in an iframe next to the form. There is no separate preview address to exclude. Every page an editor opens, on the production domain, loads your scripts and counts as a visit.

Check for the frame before loading:

```tsx
// components/SiteScripts.tsx
'use client';

import { useEffect } from 'react';

export function SiteScripts() {
  useEffect(() => {
    if (window.self !== window.top) return; // inside Tina's editor
    if (document.getElementById('example-tag')) return;

    const s = document.createElement('script');
    s.id = 'example-tag';
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }, []);

  return null;
}
```

Render `<SiteScripts />` at the end of `<body>` in the layout.

Tina also has a `useEditState` hook in `tinacms/dist/react`. It is not a good guard here. It starts as `false` and changes only after the editor replies, and by then the script has loaded.

Some guides test for a `tina-edit` address parameter or a `tina_token` cookie. Neither is in Tina's documentation.

The editor itself is a separate static page built into `/admin`. It does not use your layout, so your scripts are not in it. Do not add them: editors are signed in there.

## Branch previews

With the editorial workflow, drafts live on branches, and hosts such as Vercel and Netlify build a site for each. Load scripts only when the host's environment variable says production: `VERCEL_ENV` on Vercel, `CONTEXT` on Netlify.

## Storing an ID as content

A settings collection with a single JSON file can hold a tag ID. The change is a commit, and static pages show it after the next build.

Environment variables work too, but mind the prefix. Anything starting `TINA_PUBLIC_` or `NEXT_PUBLIC_` is written into the public `/admin` files. That is harmless for a tag ID and not for a secret.

## Page changes and policies

Next.js and other React frameworks change pages without a reload, so the script runs once per visit.

If you send a Content-Security-Policy, allow the script's domain, and keep `frame-ancestors 'self'`. With `'none'`, or with `X-Frame-Options: DENY`, visual editing cannot show the site.

## Check that it is live

Open a page in its own tab and look for the script in the Network tab. Then open it through `/admin` and confirm that it does not load.
