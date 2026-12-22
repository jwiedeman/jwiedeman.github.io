---
title: Add scripts and tags
summary: Sanity does not render your pages, so scripts go in the front end. What is specific to Sanity is keeping them out of the Studio and out of previews.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sanity.io/docs/platform-management/platform-terminology
    quotes:
      - "Your various frontends and the Sanity Studio can be configured to query from or write data to multiple projects."
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - "Next.js will ensure the script will only load once, even if a user navigates between multiple routes in the same layout."
  - url: https://www.sanity.io/docs/nextjs/embedding-sanity-studio-in-nextjs
    quotes:
      - "Sanity Studio can run as a route inside your Next.js application"
      - "Prompts you to choose a studio route (default: /studio)."
      - "The studio route gets its own layout without the Live Content and Visual Editing components. Each group needs its own root layout"
  - url: https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
    quotes:
      - "Defining multiple root layouts."
      - "If you use multiple root layouts without a top-level layout.js file, make sure your home route (/) is defined within one of the route groups"
  - url: https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router
    quotes:
      - "The studio loads the Next.js frontend inside an iframe."
      - "This activates Next.js Draft Mode in the iframe session."
      - "sanityFetch returns strings with invisible characters embedded in them."
  - url: https://www.sanity.io/docs/visual-editing/visual-editing-client-stega
    quotes:
      - "Stega only encodes string values, so number, boolean, and other non-string fields aren't editable by default."
      - "values at paths where the last segment starts with _ (for example, _type, _ref)"
  - url: https://www.sanity.io/docs/visual-editing/troubleshooting-visual-editing
    quotes:
      - "import {stegaClean} from @sanity/client/stega"
      - "Stega anywhere else always causes bugs and must be avoided"
  - url: https://www.sanity.io/docs/content-lake/keeping-your-data-safe
    quotes:
      - "everyone can query for content in the dataset without being authorized"
      - "Treat anything you save in a dataset as readable by everyone who can read that dataset."
  - url: https://www.sanity.io/docs/nextjs/caching-and-revalidation-in-nextjs
    quotes:
      - "A page can show stale content because of either cache, or both."
  - url: https://www.sanity.io/docs/developer-guides/add-analytics-to-sanity-studio
    quotes:
      - "you can't add <script> tags to its HTML <head> directly"
      - "Use the studio.components.layout override in your studio configuration to mount the analytics component alongside the default layout."
order: 1
---

Sanity stores content, and your front end queries it.[^1] There is no Sanity setting that puts a script on your site. Add scripts in the project that builds the site, following that framework's own instructions. In Next.js:

```tsx
// app/(site)/layout.tsx
import Script from 'next/script'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="https://example.com/tag.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
```

Next.js loads the script once, not again when a visitor follows a link to another page that uses the same layout.[^2] Check how the tool records later page views.

## Keep it out of the Studio

Sanity Studio can run on its own address or inside your site, by default at `/studio`.[^3] If it is embedded, a script in the top-level layout also loads for editors. It records their work, and any tool that reads the page can pick up unpublished text.

Give the Studio its own root layout.[^3] In Next.js, put the site in one route group and the Studio in another, such as `app/(site)/` and `app/(studio)/`, with no `layout.tsx` above them. The home page then has to live inside the site group.[^4]

If you do want to measure how editors use the Studio, do it separately. You cannot add a tag to its `<head>`. Sanity documents a small component mounted through `studio.components.layout`.[^10] Use a different ID from the public site.

## Keep it out of previews

The Presentation tool shows your site in an iframe inside the Studio and switches on draft mode.[^5] Without a check, each preview counts as a visit.

```tsx
import { draftMode } from 'next/headers'
import Script from 'next/script'

export async function SiteScripts() {
  const { isEnabled } = await draftMode()
  if (isEnabled) return null
  return <Script src="https://example.com/tag.js" strategy="afterInteractive" />
}
```

There is a second reason. With visual editing set up, draft mode adds invisible characters to text to tell the editor where each string came from.[^5] Sanity calls this *stega*. A script that reads titles or categories from the page would send those characters along, and the values would no longer match the real ones. Numbers are not affected.[^6] If you must read content in draft mode, clean it with `stegaClean` from `@sanity/client/stega`.[^7]

## Pass content fields to your tags

The document type, category and author are useful in reports, but only fields named in your GROQ query reach the page. Write them as JSON, so that a quotation mark in a title cannot break the script:

```tsx
export function PageData({ post }: { post: { _id: string; _type: string; category: string | null } }) {
  const data = { event: 'page_data', content_id: post._id, content_type: post._type, category: post.category }
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return (
    <script
      dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || []; window.dataLayer.push(${json});` }}
    />
  )
}
```

This is a sketch that we have not run against a live project. An inline script like this covers the first page load only. For internal links, push the same object from the code that handles your page views. Leave the component out in draft mode as well: Sanity warns that stega inside a script always causes bugs.[^7]

## Store the ID as content

If editors should manage a tag ID, add a string field to a settings document and pass its value to the component above. Do not store whole scripts: anyone who can edit that document could then run code on the live site. A public dataset can be read by anyone, so never keep a secret key there.[^8]

A changed ID reaches the site only after [both caches](doc:sanity/troubleshoot/common-problems#edits-do-not-show-on-the-site) let go of the old one.[^9]

## Check that it works

Open the live site in a private window and look for the request in the Network panel. Then open a preview in the Studio and confirm that the request is absent.
