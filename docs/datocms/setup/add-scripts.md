---
title: Add scripts and tags
summary: DatoCMS renders no pages, so tags go in your front end; switch them off in draft mode, where editors browse your site and text carries hidden data.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.datocms.com/docs/visual-editing
  - https://www.datocms.com/docs/next-js/visual-editing
  - https://www.datocms.com/marketplace/plugins/i/datocms-plugin-web-previews
  - https://www.datocms.com/docs/content-delivery-api/api-endpoints
order: 1
---

DatoCMS only supplies content, through an API. Put the script in the layout of the site that displays it. DatoCMS plugins and settings cannot add anything to your public pages.

## Switch tags off in draft mode

Editors look at your real site in two ways: directly, in draft mode, and inside DatoCMS through the Web Previews plugin, which loads it in an iframe. Both would count as visits. Use one condition for draft content and tags:

```tsx
// app/layout.tsx (Next.js 15 or later)
import { draftMode } from 'next/headers';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const draft = (await draftMode()).isEnabled;
  return (
    <html lang="en">
      <head>
        {draft ? null : <script async src="https://example.com/tag.js" />}
      </head>
      <body>{children}</body>
    </html>
  );
}
```

There is a second reason. With visual editing on, DatoCMS hides data inside text fields as invisible characters. A title then looks right on screen, but a script that reads it sends a longer string that matches nothing in your reports. Only request this data in draft mode: the `contentLink` option must not be set for normal visitors.

## Security headers

If your site sends a `frame-ancestors` policy, previews stay blank unless it allows both of these. The browser checks every frame in the chain, so one is not enough:

- `https://plugins-cdn.datocms.com`
- your project's admin address, such as `https://your-project.admin.datocms.com`

This does not affect tags. If you have a `script-src` policy, the tag's domain has to be allowed there.

## Keep test content out of reports

Each API request reads the primary environment unless it has an `X-Environment` header, and published records unless it has `X-Include-Drafts`. A staging site that reads a sandbox environment still loads production tags unless you give it a different ID. Set tag IDs per deployment, in environment variables.

If staff need to change an ID themselves, use a single-instance model with a plain text field and a format validation. Store the ID, not a script.

## Check it is live

Test the public site in a private window. Then open the same page in the Visual Editing tab and confirm in the Network tab that the tag is absent.
