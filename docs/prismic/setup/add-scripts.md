---
title: Add scripts and tags
summary: Prismic does not render your site, so scripts go in the front end; keep them out of the slice simulator and preview sessions.
status: reviewed
checked: 2026-12-16
sources:
  - https://prismic.io/docs/previews
  - https://prismic.io/docs/nextjs
  - https://prismic.io/docs/nuxt
  - https://prismic.io/docs/environments
  - https://github.com/prismicio/prismic-client/blob/master/src/cookie.ts
order: 1
---

Prismic stores content and serves it through an API. It has nowhere to paste a script. Add the script to the site that displays the content, in the layout shared by every page.

What is specific to Prismic is that editors open your real site in two ways, and both run your scripts:

- **Live previews.** The Page Builder loads your `/slice-simulator` route in an iframe, once for each slice thumbnail, and refreshes them as the editor types.
- **Full-website previews.** An editor, or anyone with a shared link, browses the real site with draft content. The session is marked by the cookie `io.prismic.preview`.

Without a check, one editing session can look like dozens of visits.

## Next.js

`components/SiteScripts.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteScripts() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/slice-simulator")) return;
    if (document.cookie.includes("io.prismic.preview=")) return;
    if (document.getElementById("example-tag")) return;

    const s = document.createElement("script");
    s.id = "example-tag";
    s.async = true;
    s.src = "https://example.com/tag.js";
    document.head.appendChild(s);
  }, [pathname]);

  return null;
}
```

Render it in `app/layout.tsx`, next to `<PrismicPreview>`:

```tsx
<body>
  {children}
  <SiteScripts />
</body>
```

In Nuxt the simulator is `pages/slice-simulator.vue`, and in SvelteKit it is also a `/slice-simulator` route. The same two checks work there.

## Page changes

All three frameworks change pages in the browser without reloading. The script loads once per visit, not once per page. If the tool counts pages, check whether it detects address changes by itself.

## Storing IDs in Prismic

A single page type for site settings can hold a tag ID, so editors can change it without a deployment. Read it in the layout. Do not store script code in a rich text field. Prismic treats it as text, and anyone who can publish could run code on the site.

## Environments

Prismic environments are separate repositories with cloned content, available as a paid add-on on the Platinum and Enterprise plans. The site connected to one still has your production tag in its code. Load the script only when the deployment's own environment variable says production.

## Content-Security-Policy

If you send a policy, allow the script's domain in `script-src`. Keep `https://*.prismic.io` in `frame-ancestors`, or the Page Builder shows an error in place of previews. The older `X-Frame-Options` header blocks previews as well.

## Check that it is live

Open the published site in a private window and look for the script in the Network tab. Then open a preview from the Page Builder and confirm that it does **not** load.
