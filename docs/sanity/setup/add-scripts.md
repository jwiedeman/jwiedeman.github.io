---
title: Add scripts and tags
summary: Sanity does not render your pages, so scripts go in the front end. What is specific to Sanity is keeping them out of the Studio and out of previews.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router
  - https://www.sanity.io/docs/studio/embedding-sanity-studio
  - https://nextjs.org/docs/app/guides/draft-mode
  - https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
order: 1
---

Sanity stores content and sends it through an API. It has no page template and no script field. Add scripts in the project that builds the site, following that framework's own instructions. In Next.js:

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

Most front ends used with Sanity change pages without a full reload. The script loads once, so check how the tool records later page views.

## Keep it out of the Studio

Sanity Studio can run on its own address or inside your site, often at `/studio`. If it is embedded, a script in the top-level layout also loads for editors. It records their work, including the titles of unpublished documents.

Give the Studio its own root layout. In Next.js, put the site in one route group and the Studio in another, such as `app/(site)/` and `app/(studio)/`, with no `layout.tsx` above them.

## Keep it out of previews

The Presentation tool shows your site in an iframe inside the Studio and switches on draft mode. Without a check, each preview counts as a visit.

```tsx
import { draftMode } from 'next/headers'
import Script from 'next/script'

export async function SiteScripts() {
  const { isEnabled } = await draftMode()
  if (isEnabled) return null
  return <Script src="https://example.com/tag.js" strategy="afterInteractive" />
}
```

There is a second reason. In draft mode, text fields contain invisible characters that tell the editor where each string came from (Sanity calls this *stega*). A script that reads titles or prices from the page would send those characters along, and the values would no longer match the real ones. If you must read content in draft mode, clean it with `stegaClean` from `@sanity/client/stega`.

## Store the ID as content

If editors should manage a tag ID, add a string field to a settings document and pass its value to the component above. Do not store whole scripts. Anyone with edit rights to the dataset could then run code on the live site. Remember that a public dataset can be read by anyone, so never keep a secret key there.

A changed ID reaches the site only after its cached pages are rebuilt or revalidated.

## Check that it works

Open the live site in a private window and look for the request in the Network panel. Then open a preview in the Studio and confirm that the request is absent.
