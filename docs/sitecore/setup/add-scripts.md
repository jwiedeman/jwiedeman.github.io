---
title: Add scripts and tags
summary: "Where a third-party script goes depends on who renders the page, whether SXA, your own MVC layout, or a separate front end."
status: reviewed
checked: 2026-12-16
sources:
  - https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/the-metadata-partial-design.html
  - https://doc.sitecore.com/sai/en/users/sitecoreai/design-components/components/wrapping-code-in-a-component/add-html-and-javascript-to-a-component.html
  - https://github.com/Sitecore/xmcloud-starter-js/tree/main/examples/basic-nextjs
order: 1
---

## Self-hosted with SXA

SXA has a place for this, and no code change is needed.

1. In the Experience Editor, open `<site collection>/<site>/Presentation/Partial Designs/Metadata`.
2. Add an **HTML Snippet** component to the `head`, `body-top` or `body-bottom` placeholder.
3. Enter the script, save and publish.

```html
<script async src="https://example.com/tag.js"></script>
```

The metadata partial design affects only pages whose page design includes it. If a script is missing from some pages, check their page design. The same partial also offers a **Google Analytics** component.

## Self-hosted MVC without SXA

Edit the site's main layout view in the solution and deploy it. Sites that share a layout share the script, so test `Sitecore.Context.Site.Name` if only one of them should load it.

## SitecoreAI and other headless sites

Sitecore stores the content; your front end renders the page. In Sitecore's Next.js starter, shared scripts belong in `src/Scripts.tsx`, which the page layout includes. The site also runs inside Sitecore's page editor, so load tags only in normal mode. Add a component like this to `Scripts.tsx`:

```tsx
'use client';
import Script from 'next/script';
import { useSitecore } from '@sitecore-content-sdk/nextjs';

export default function ThirdPartyTag() {
  const { page } = useSitecore();
  if (!page.mode.isNormal) return null;
  return <Script src="https://example.com/tag.js" strategy="afterInteractive" />;
}
```

Without that check, editors' work is counted as visits. Where the front end uses client-side navigation, the script loads once per visit, not once per page.

Marketers can also place a script through the Component builder, by adding an HTML block or linking a hosted JavaScript file. It then runs only on pages that use that component.

## Check that it is live

Publish the item or deploy the front end, then open the public address rather than the editor. If the script is in the source but does not run, look in the browser console for a Content-Security-Policy error.
