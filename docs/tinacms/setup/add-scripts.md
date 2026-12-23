---
title: Add scripts and tags
summary: Scripts go in the site's own layout. Visual editing loads that same site in an iframe, so check for the frame before loading anything.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/app/src/preview.tsx
    quotes:
      - "id='tina-iframe'"
      - "src={props.url}"
  - url: https://tina.io/docs/contextual-editing/react
    quotes:
      - "This is a setup that allows your website and editor window to sit side-by-side, showing your changes in real-time."
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/react.tsx
    quotes:
      - "const [edit, setEdit] = React.useState(false);"
      - "if (event.data?.type === 'tina:editMode') {"
      - "return addMetadata(id, dataCopy, []);"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/bridge/src/edit-mode.ts
    quotes:
      - "Server-side check: is this request being rendered inside the TinaCMS"
      - "`Sec-Fetch-Dest: iframe` AND a same-origin Referer under"
      - "export const EDIT_COOKIE = '__tina_edit';"
  - url: https://tina.io/docs/reference/config
    quotes:
      - "The TinaCMS admin is a statically built SPA."
      - "Environment variables are embedded into the admin's JavaScript at build time"
      - "TINA_PUBLIC_* TinaCMS-specific public variables"
  - url: https://tina.io/docs/tinacloud/editorial-workflow
    quotes:
      - "Instead of saving your content directly to a protected branch (e.g., main), a new branch is created."
  - url: https://vercel.com/docs/environment-variables/system-environment-variables
    quotes:
      - "The value can be either production, preview, or development."
  - url: https://docs.netlify.com/build/configure-builds/environment-variables/
    quotes:
      - "It can be production, deploy-preview, branch-deploy, or dev."
  - url: https://tina.io/docs/features/data-fetching
    quotes:
      - "SSG sites pre-build all pages at deployment time"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
    quotes:
      - "This resource may not be embedded. The single quotes are mandatory."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
    quotes:
      - "The document cannot be loaded in any frame, regardless of origin"
  - url: https://tina.io/docs/tinacloud/network-requirements
    quotes:
      - "The TinaCMS admin UI emits product-analytics events via PostHog"
  - url: https://nextjs.org/docs/app/getting-started/linking-and-navigating
    quotes:
      - "Next.js comes with built-in prefetching, streaming, and client-side transitions"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/lib/posthog/posthogProvider.ts
    quotes:
      - "If telemetry is disabled, mark as initialized but don't set up PostHog"
  - url: https://nextjs.org/docs/app/guides/environment-variables
    quotes:
      - "Non-NEXT_PUBLIC_ environment variables are only available in the Node.js environment, meaning they aren't accessible to the browser"
order: 1
---

Tina edits files in your repository and leaves the pages to your framework. Add scripts to the layout every page shares, for example `app/layout.tsx` in Next.js.

## Visual editing runs your scripts

With visual editing, the editor at `/admin` shows your real site next to the form.[^2] It does that in an iframe that loads the page's own address.[^1] Every page an editor opens on the production site therefore loads your scripts, and an analytics tag will normally count it as a visit.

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

Render `<SiteScripts />` at the end of `<body>` in the layout. We have not run this sample against a live project. It also skips the tag when any other site frames your pages.

Three other tests look right and are not:

- **`useEditState`** starts as `false` and changes only when the editor's message arrives,[^3] by which time the script has loaded.
- **`[data-tina-field]` in the page** is a click-to-edit marker that your own components print. In React, `useTina` adds the data behind it whether or not the editor is open,[^3] so ordinary visitors get the attribute too, and this test switches your analytics off for everyone.
- **The `__tina_edit` cookie** alone can outlast the editing session. Tina's own server check combines it with the `Sec-Fetch-Dest: iframe` header.[^4] On an Astro site that renders on the server, use that check: `isEditMode(request)` from `@tinacms/astro/is-edit-mode`.

The editor itself is a separate static app,[^5] which does not use your layout. Leave your scripts out of it, because editors are signed in there. It does send Tina's own usage events to PostHog,[^12] which you may notice in the Network tab. Set `telemetry: 'disabled'` in `tina/config.ts` to stop them.[^14]

## Branch previews

With the editorial workflow, drafts live on their own branches,[^6] and a host such as Vercel or Netlify can build a site for each. Load scripts only when the host says the build is production: `VERCEL_ENV` on Vercel,[^7] `CONTEXT` on Netlify.[^8] In Next.js, read the variable in the layout, which runs on the server. A browser component such as the sample above sees only names that start with `NEXT_PUBLIC_`.[^15]

## Storing an ID as content

A settings collection with a single JSON file can hold a tag ID. The change is a commit, and static pages show it after the next build.[^9] Any [project editor](doc:tinacms/admin/roles#what-the-roles-do-not-cover) can then change it.

An environment variable keeps it with the developers. Anything starting `TINA_PUBLIC_` or `NEXT_PUBLIC_` is written into the public `/admin` files at build time.[^5] That is harmless for a tag ID and not for a secret.

## Page changes and policies

Next.js changes pages without a full reload,[^13] so the script runs once per visit. [Single-page app tracking](doc:concepts/tracking/spa-tracking) covers counting the later views.

If you send a Content-Security-Policy, allow the script's domain, and use `frame-ancestors 'self'`. With `'none'`,[^10] or with `X-Frame-Options: DENY`,[^11] the browser refuses to show the site inside the editor.

## Check that it is live

Open a page in its own tab and look for the script in the Network tab. Then open it through `/admin` and confirm that it does not load.
