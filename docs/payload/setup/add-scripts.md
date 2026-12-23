---
title: Add scripts and tags
summary: Payload runs inside your Next.js app, so scripts go in the front end's layout, not in one that the admin panel shares.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/admin/overview.mdx
    quotes:
      - "all Payload routes are nested within the `(payload)` route group"
      - "is where Payload manages the `html` tag of the document"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/app/(frontend)/layout.tsx
    quotes:
      - "const { isEnabled } = await draftMode()"
      - "export default async function RootLayout({ children }: { children: React.ReactNode }) {"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/live-preview/overview.mdx
    quotes:
      - "Live Preview works by rendering an iframe on the page that loads your front-end application."
      - "This value is used as the iframe `src`."
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/app/(frontend)/next/preview/route.ts
    quotes:
      - "draft.enable()"
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - "Next.js will ensure the script will only load once, even if a user navigates between multiple routes in the same layout."
  - url: https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
    quotes:
      - "If you navigate between routes that use different root layouts, it'll trigger a full page reload."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/overview.mdx
    quotes:
      - "Payload sets a default function that simply checks if a user is present on the request."
      - "all Access Control is _skipped_ by default"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/globals.mdx
    quotes:
      - "Global-level Access Control is specified within each Global's `access` property and allows you to define which users can read or update Globals."
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/README.md
    quotes:
      - "We've added hooks to collections and globals so that all of your pages, posts, footer, or header changes will automatically be updated in the frontend via on-demand revalidation"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/blank/src/app/(payload)/layout.tsx
    quotes:
      - "DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME."
  - url: https://payloadcms.com/docs/getting-started/what-is-payload
    quotes:
      - "Explore the auto-generated React UI that matches the shape of your data"
order: 1
---

The admin panel is generated from your own config,[^11] so it has no script field unless you build one. Payload is installed in a Next.js app that usually contains the public site as well:

| Folder | Contains |
|---|---|
| `app/(payload)/` | Admin panel and API.[^1] The layout there is generated, and your changes may be overwritten[^10] |
| `app/(frontend)/` | Your site, in Payload's website template[^2] |

Add scripts to the **front end's** layout, `app/(frontend)/layout.tsx`:

```tsx
import { draftMode } from 'next/headers'
import Script from 'next/script'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html lang="en">
      <body>
        {children}
        {!isEnabled && (
          <Script src="https://example.com/tag.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  )
}
```

Do not create an `app/layout.tsx` above both folders. Payload's own layout already produces the `<html>` element.[^1] A script in a shared layout would also run in the admin panel, where it records editors and the addresses of unpublished documents.

If your site is a separate project that reads Payload's API, add the script there. Nothing in Payload is involved.

## Previews

**Live Preview** shows the front end in an iframe in the admin panel,[^3] so every script on the page runs while someone edits. The `draftMode` check above only helps if your preview address switches draft mode on. The website template's does.[^4] If yours points straight at the normal page, test for the iframe instead:

```tsx
'use client'
import Script from 'next/script'
import { useEffect, useState } from 'react'

export function SiteScripts() {
  const [framed, setFramed] = useState(true)
  useEffect(() => setFramed(window.self !== window.top), [])
  return framed ? null : <Script src="https://example.com/tag.js" />
}
```

This also skips visitors who see your site embedded in someone else's page.

## Page changes

Links within the site do not reload the page, so the script loads once.[^5] Check how the tool records later page views. Moving between the site and the admin panel does reload, because each has its own root layout.[^6]

## Let editors change the ID

Add a Global with a text field for the ID and read it on the server with `payload.findGlobal`. Two settings matter:

- **Who can change it.** By default that is any logged-in user.[^7] Set the Global's `update` access to [administrators only](doc:payload/admin/roles).[^8] You can leave `read` closed to the public, because queries made on the server skip access control in version 3.[^7]
- **When the change shows.** Pages that were built ahead of time keep the old ID. The website template clears them with a hook on each Global,[^9] and yours needs [the same kind of hook](doc:payload/troubleshoot/common-problems#a-published-change-does-not-show-on-the-site).

Store the ID and not a whole script, which would let any editor run code on the site.

## Check that it works

Open the live site in a private window and find the request in the Network panel. Then load `/admin` and confirm that the request is absent. If it is missing from the site, see [events not firing](doc:payload/troubleshoot/events-not-firing).
