---
title: Add scripts and tags
summary: Prismic does not render your site, so scripts go in the front end; keep them out of the slice simulator and preview sessions.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/previews
    quotes:
      - "Each slice preview iframe loads your website's /slice-simulator route"
      - "Live previews show content updates in real-time while editing in the Page Builder."
      - "Your preview route stores the token in the io.prismic.preview cookie"
      - "These links allow anyone to view draft content without needing access to your Prismic repository."
      - "The Page Builder shows your website inside Prismic, and some websites tell browsers not to allow that."
      - "add https://*.prismic.io to its frame-ancestors value"
      - "If your website uses the older X-Frame-Options header instead, use the header above in its place."
  - url: https://raw.githubusercontent.com/prismicio/prismic-toolbar/HEAD/src/lib/env.ts
    quotes:
      - "the editor's preview iframe; the editor pushes refs."
      - "win.name === \"prismic:embedded-preview\""
      - "win.name === \"prismic:embedded-preview:poll\""
  - url: https://raw.githubusercontent.com/prismicio/prismic-next/HEAD/src/getPreviewRef.ts
    quotes:
      - "The toolbar's JSON cookie has a `preview` entry only while a preview is active."
  - url: https://prismic.io/docs/nuxt
    quotes:
      - "The Prismic CLI creates the simulator page at pages/slice-simulator.vue"
  - url: https://prismic.io/docs/sveltekit
    quotes:
      - "The Prismic CLI creates the simulator page at src/routes/slice-simulator/+page.svelte"
  - url: https://nextjs.org/docs/app/getting-started/linking-and-navigating
    quotes:
      - "Next.js comes with built-in prefetching, streaming, and client-side transitions"
  - url: https://nuxt.com/docs/getting-started/routing
    quotes:
      - "page transitions are performed in JavaScript by updating the browser URL. This prevents full-page refreshes"
  - url: https://svelte.dev/docs/kit/glossary
    quotes:
      - "In SvelteKit, client-side routing will be used by default"
  - url: https://prismic.io/docs/content-modeling
    quotes:
      - "Only one document of this type can be published. For example, website settings or a navigation menu."
  - url: https://prismic.io/docs/environments
    quotes:
      - "An environment clones content from your production repository into a new repository"
      - "The env set command saves the environment's domain to a variable in .env.local."
      - "Nuxt: NUXT_PUBLIC_PRISMIC_ENVIRONMENT"
      - "SvelteKit: PUBLIC_PRISMIC_ENVIRONMENT"
      - "process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || prismicConfig.repositoryName"
  - url: https://raw.githubusercontent.com/prismicio/prismic-toolbar/HEAD/README.md
    quotes:
      - "Loads a small script on every page, then at most one bundle for what the page needs."
      - "Prismic's framework integrations add it for you"
  - url: https://raw.githubusercontent.com/prismicio/prismic-toolbar/HEAD/src/prismic.ts
    quotes:
      - "if (!getCookie(sessionCookieName) && !getCookie(previewCookieName)) return"
      - "v4 only knows whether a preview is active once the repository's shell answers."
      - "such as `https://static.cdn.prismic.io`"
  - url: https://raw.githubusercontent.com/prismicio/prismic-next/HEAD/src/PrismicPreview.tsx
    quotes:
      - "const toolbarSrc = getToolbarSrc(repositoryName, { version: 5, host })"
  - url: https://nextjs.org/docs/app/api-reference/functions/use-pathname
    quotes:
      - "When cacheComponents is enabled, usePathname may require a Suspense boundary."
      - "Wrap the component (or a parent) in a Suspense boundary so its fallback can be rendered during prerendering; otherwise, the build fails."
  - url: https://raw.githubusercontent.com/nuxt-modules/prismic/HEAD/src/runtime/plugin.ts
    quotes:
      - "src: getToolbarSrc(client.repositoryName, { version: 5,"
  - url: https://raw.githubusercontent.com/prismicio/prismic-svelte/HEAD/src/kit/PrismicPreview.svelte
    quotes:
      - "getToolbarSrc(repositoryName, { version: 5, host })"
  - url: https://prismic.io/docs/nextjs
    quotes:
      - "This guide uses Cache Components."
order: 1
---

Prismic stores content and serves it through an API. It has nowhere to paste a script. Add the script to the site that displays the content, in the layout shared by every page.

What is specific to Prismic is that editors open your real site while they work, and that runs your scripts:

- **Live previews.** Each slice thumbnail in the Page Builder is an iframe that loads your `/slice-simulator` route.[^1]
- **The site inside the Page Builder.** Prismic also shows your website in its own iframe,[^1] whose window name starts with `prismic:embedded-preview`.[^2]
- **Full-website previews.** An editor, or anyone with a shared link, browses the real site with draft content. The cookie `io.prismic.preview` marks the session.[^1]

Without a check, one editing session can send a page view for every slice on the page.

## Next.js

`components/SiteScripts.tsx` (not run against a live repository):

```tsx
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function isPrismicPreview() {
  if (window.name.startsWith("prismic:embedded-preview")) return true;
  const name = "io.prismic.preview=";
  const cookie = document.cookie.split("; ").find((c) => c.startsWith(name));
  const value = decodeURIComponent(cookie?.slice(name.length) ?? "");
  // The cookie holds a plain reference, or JSON with a "preview" entry.
  return value.startsWith("{") ? value.includes('"preview"') : value !== "";
}

export function SiteScripts() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/slice-simulator")) return;
    if (isPrismicPreview()) return;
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

Render it in `app/layout.tsx`:

```tsx
import { Suspense } from "react";
import { SiteScripts } from "@/components/SiteScripts";

// inside the <html> element:
<body>
  {children}
  <Suspense fallback={null}>
    <SiteScripts />
  </Suspense>
</body>
```

Keep the `<Suspense>`. If Next.js runs with Cache Components, which Prismic's guide uses,[^17] `usePathname` can fail the build without it.[^14]

The JSON test matters because the cookie can exist without a preview. Its JSON form has a `preview` entry only while a preview is active,[^3] and Prismic's own Next.js package makes the same test. Checking only that the cookie exists could shut out real visitors.

In Nuxt the simulator is `pages/slice-simulator.vue`,[^4] and in SvelteKit it is `src/routes/slice-simulator/+page.svelte`.[^5] The same checks work there.

## Page changes

Links in Next.js,[^6] Nuxt[^7] and SvelteKit[^8] change the page in the browser without a reload. The script loads once per full page load, not once per page viewed. If the tool counts pages, check whether it detects address changes by itself.

## Storing IDs in Prismic

A custom type set to **Single type**, meant for things like website settings,[^9] can hold a tag ID, so editors can change it without a code change. Read it in the layout. A site built in advance still has to rebuild before the new value shows. Do not store script code this way: anyone who can publish could then run code on the site.

## Environments

A Prismic [environment](doc:prismic/admin/access-overview#environments) is a separate repository with cloned content.[^10] The site connected to it still has your production tag in its code. Prismic's setup reads the environment's name from a variable, so load the script only when that variable is empty. It is `NEXT_PUBLIC_PRISMIC_ENVIRONMENT` in Next.js, `NUXT_PUBLIC_PRISMIC_ENVIRONMENT` in Nuxt and `PUBLIC_PRISMIC_ENVIRONMENT` in SvelteKit.[^10]

## What Prismic itself loads

The preview toolbar puts a script from `static.cdn.prismic.io` on every page, and the framework packages add it for you.[^11] List it when you audit third-party scripts. In version 5 of the toolbar, that script stops at once if the visitor has no preview cookie. Version 4 has to ask the repository first, so it makes further requests for every visitor.[^12] The script address shows which one you have: version 5 has `v=5` in it. If yours does not, update the Prismic package for your framework. The current packages for Next.js,[^13] Nuxt[^15] and SvelteKit[^16] all ask for version 5.

## Content-Security-Policy

If you send a policy, allow the new script's domain in `script-src`, along with `static.cdn.prismic.io` for the toolbar.[^12] Keep `https://*.prismic.io` in `frame-ancestors`, or the Page Builder cannot show your site. The older `X-Frame-Options` header has to go.[^1]

## Check that it is live

Open the published site in a private window and look for the script in the Network tab. Then open a preview from the Page Builder and confirm that it does **not** load.
