---
title: Add scripts and tags
summary: Strapi renders no pages, so tags belong in the front end; keep them out of its preview window and store changeable IDs in a single type.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.strapi.io/cms/features/preview
  - https://docs.strapi.io/cms/api/rest/status
  - https://docs.strapi.io/cms/configurations/middlewares
  - https://docs.strapi.io/cms/admin-panel-customization
  - https://docs.strapi.io/cms/features/content-type-builder
order: 1
---

Strapi sends content as JSON. Visitors never load a page from it, so there is no head or footer to edit. Add the script to the layout of the site that uses the API.

Do not add visitor tags to `src/admin/app`. That file customizes the admin panel, so the tag would record your editors.

## Keep the tag out of Preview

Strapi's Preview opens your real site in an iframe inside the admin panel. Every time an editor checks a draft, your tags would count a visit. Turn them off whenever draft content is being shown. With Next.js, where Strapi's guide uses draft mode:

```tsx
// app/layout.tsx (Next.js 15 or later)
import { draftMode } from 'next/headers';
import Script from 'next/script';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode();
  return (
    <html lang="en">
      <body>
        {children}
        {!isEnabled && <Script src="https://example.com/tag.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
```

Next.js moves between pages without a reload, so a script in the layout runs once per visit, not once per page.

On the paid Growth and Enterprise plans, Live Preview can also encode hidden markers into text when a request has the `strapi-encode-source-maps` header set to `true`. Send it only in preview, or the markers end up in page titles and event values.

## Security headers

Three settings are easy to confuse:

| Setting | Where | Purpose |
|---|---|---|
| `allowedOrigins` in `config/admin` | Strapi | Lists your site, so the admin panel may frame it |
| `frame-ancestors` | Your site | Allows the Strapi admin address, or Preview is blank |
| `script-src` | Your site | Allows the tag's domain, if you have a policy |

Strapi's own `strapi::security` middleware sets headers for the admin panel and API. Changing it has no effect on your site's tags.

## Store tag IDs as content

If staff need to change an ID without a deployment, create a single type with one plain text field per ID, and allow public read access to that type only. Store IDs, never whole scripts: a text field printed as raw code lets any editor run JavaScript on the site.

Strapi 5's REST API returns the published version unless you add `status=draft`, so a draft ID stays off the live site.

## Check it is live

Test the deployed site, not the Strapi address. Then open Preview from an entry and confirm in the Network tab that the tag does not load.
