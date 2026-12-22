---
title: Add scripts and tags
summary: Contentful does not render pages, so scripts go in your front end. What matters here is keeping preview visits and invisible preview characters out of the data.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-guide/references/lexicon.md
    quotes:
      - "separates content from presentation and delivers content through APIs"
  - url: https://nextjs.org/docs/app/api-reference/components/script
    quotes:
      - "afterInteractive scripts can be placed inside of any page or layout"
      - "This is the default strategy of the Script component"
  - url: https://nextjs.org/docs/app/guides/environment-variables
    quotes:
      - "After being built, your app will no longer respond to changes to these environment variables."
  - url: https://github.com/contentful/live-preview/blob/main/README.md
    quotes:
      - "If the live preview SDK is used inside of another iframe than in the contentful app"
      - "The updates are only happening on the **client-side** and in the live preview environment"
  - url: https://github.com/contentful/live-preview/blob/main/packages/live-preview-sdk/src/helpers/utils.ts
    quotes:
      - "Detects if the current page is shown inside an iframe"
      - "window.top.location.href is not accessable for non same origin iframes"
  - url: https://nextjs.org/docs/app/guides/draft-mode
    quotes:
      - "isEnabled is most useful as a signal to the editor"
      - "Other visitors continue to see the cached or pre-rendered version of the page."
  - url: https://github.com/contentful/live-preview/blob/main/packages/content-source-maps/README.md
    quotes:
      - "Content Source Maps are only available on our Premium plan."
      - "The process employs steganography to conceal metadata within invisible Unicode characters"
      - "You can remove the hidden strings using the `splitEncoding` function from the Live Preview SDK."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Send the cookie with both cross-site and same-site requests."
      - "The Secure attribute must also be set when using this value."
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-html-renderer/src/index.ts
    quotes:
      - "let nodeValue = escapeHtml(node.value);"
  - url: https://nextjs.org/docs/app/guides/static-exports
    quotes:
      - "all server-rendered content must be generated during the build"
      - "Image Optimization with the default loader Draft Mode"
  - url: https://github.com/contentful/apps/blob/master/apps/netlify/README.md
    quotes:
      - "fires the configured build hooks when Entries or Assets are published/unpublished"
order: 1
---

Contentful stores content and delivers it through APIs, separate from how it is presented.[^1] It has no page template and no head field to paste into. Put the script in the layout file of the site that reads from Contentful. In a Next.js app:[^2]

```jsx
// app/layout.jsx
import Script from 'next/script';
import { draftMode } from 'next/headers';

export default async function RootLayout({ children }) {
  const { isEnabled } = await draftMode();
  const tagsOn = process.env.NEXT_PUBLIC_ENABLE_TAGS === 'true' && !isEnabled;
  return (
    <html lang="en">
      <body>
        {children}
        {tagsOn && <Script src="https://example.com/tag.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
```

With `output: 'export'`, leave out the draft mode lines: a static export does not support Draft Mode.[^10] This is a sketch that we have not run against a live space. Whether a click reloads the page, and any caching or security policy, depend on the front end and its host.

## Keep editors out of your data

Live preview shows your site in an iframe inside the Contentful web app.[^4] Without a check, each preview counts as a visit. There are three ways to stop that, best first:

- **Run preview as its own deployment** with the tag switched off, as the variable above does. Next.js fixes `NEXT_PUBLIC_` values when it builds,[^3] so build the preview separately. If you promote that same build to production, the tags stay off.
- **Check draft mode on the server** if preview shares the production site. Only the editor's browser is in draft mode, and other visitors get the normal page.[^6]
- **Check for a frame** as a backstop. `window.self !== window.top` is true inside live preview. Contentful's own SDK also looks at `window.top` to tell.[^5]

A cookie works inside that iframe only if it is set with `SameSite=None; Secure`.[^8] That includes the cookie in which a consent banner stores a choice. Without it the banner can come back on every load. If the preview pane is empty instead, see [live preview is blank](doc:contentful/troubleshoot/common-problems#live-preview-is-blank).

## Hidden characters in preview text

On the Premium plan, preview text can carry Content Source Maps: data hidden in invisible characters that tells the editor which field a string came from.[^7] A tag that reads a title or category from such a page sends those characters too, and the value no longer matches the real one. This is a second reason to leave tags out of previews. If you must read the text, clean it with `splitEncoding` from the Live Preview SDK.[^7]

## Tag IDs as content

You can keep a container or account ID in a "Site settings" entry, so that editors can change it without a developer. Weigh the cost first:

- Anyone who can publish that entry can change what runs on the site. [Roles](doc:contentful/admin/roles) decide who that is.
- Store the ID only, never a block of script. A script typed into a Rich Text field does not run anyway: Contentful's HTML renderer escapes it, and it shows as text.[^9]
- A fully static site gets its content when it is built,[^10] so a new ID waits for the next build. Contentful's Netlify app can start one each time an entry is published.[^11]
- Use a different value for staging, or test traffic lands in the live account.

For most sites an environment variable is simpler.

## Check that it works

Open the public site in a private window and look for `tag.js` in the Network panel. Then open an entry in live preview and confirm that the request is absent.
