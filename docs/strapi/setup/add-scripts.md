---
title: Add scripts and tags
summary: Strapi renders no pages, so tags belong in the front end; keep them out of its preview window and store changeable IDs in a single type.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/features/preview
    quotes:
      - 'allows the admin panel to load the front-end window in an iframe'
      - 'This requires the front-end application to have its own header directive, the CSP frame-ancestors directive.'
      - 'Metadatas will only be added in your Content API responses when the strapi-encode-source-maps header is set to true.'
      - 'metadata encoded as hidden characters in your string-based content'
      - 'Make sure to only pass the header when you detect that your site is rendered in a preview context.'
      - 'if (status === "published") { draftMode().disable(); }'
      - 'switch between previewing the draft and the published version'
      - 'Live Preview available only with the CMS Growth and Enterprise plans.'
  - url: https://docs.strapi.io/cms/api/rest/status
    quotes:
      - 'returns either published versions (default) or drafts by passing status=draft'
  - url: https://docs.strapi.io/cms/configurations/middlewares
    quotes:
      - 'The security middleware is based on koa-helmet.'
      - 'enabled for the entire Strapi server application'
  - url: https://docs.strapi.io/cms/admin-panel-customization
    quotes:
      - 'Admin panel customization is done by tweaking the code of the src/admin/app file'
  - url: https://docs.strapi.io/cms/features/content-type-builder
    quotes:
      - 'Single types: content-types that can only manage one entry.'
      - 'Choose between Short text (255 characters maximum) and Long text'
  - url: https://docs.strapi.io/cms/backend-customization
    quotes:
      - 'As a headless CMS, the Strapi software as a whole can be considered as the "back end" of your website or application.'
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - 'Next.js will ensure the script will only load once, even if a user navigates between multiple pages.'
  - url: https://docs.strapi.io/cms/features/users-permissions
    quotes:
      - 'Any request without a token will assume the public role permissions by default.'
order: 1
---

Strapi is the back end of your site and sends content as JSON.[^6] Visitors never load a page from it, so there is no head or footer to edit. Add the script to the layout of the site that uses the API.

Do not add visitor tags to `src/admin/app`. That file customizes the admin panel,[^4] so the tag would record your editors.

## Keep the tag out of Preview

Strapi's Preview opens your real site in an iframe inside the admin panel.[^1] Every time an editor checks a draft, your tags would count a visit. Turn them off whenever draft content is being shown. Strapi's guide for Next.js uses draft mode, so the layout can check for it:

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

**This does not cover the whole of Preview.** An editor can switch the window from the draft to the published version, and Strapi's sample code then turns draft mode off.[^1] The tag loads again. To exclude that as well, test for the iframe in the browser and start the tag only if `window.self === window.top`.

Next.js loads a script in the root layout once, however many pages the visitor opens.[^7] Page views after the first have to be sent some other way. [Single-page app tracking](doc:concepts/tracking/spa-tracking) covers that.

On the paid Growth and Enterprise plans, Live Preview can also hide markers in text when a request has the `strapi-encode-source-maps` header set to `true`.[^1] Send it only in preview, or the markers end up in page titles and event values.

## Security headers

Three settings are easy to confuse:

| Setting | Where | Purpose |
|---|---|---|
| `allowedOrigins` in `config/admin` | Strapi | Lists your site, so the admin panel may frame it [^1] |
| `frame-ancestors` | Your site | Allows the Strapi admin address to frame your site, which Preview needs [^1] |
| `script-src` | Your site | Allows the tag's domain, if you have a policy |

Strapi's own `strapi::security` middleware sets headers on what the Strapi server sends,[^3] which is the admin panel and the API. Changing it has no effect on your site's tags.

## Store tag IDs as content

If staff need to change an ID without a deployment, create a single type, which holds exactly one entry,[^5] with one short text field per ID. Then make [a role that can change only that entry](doc:strapi/admin/roles#give-marketing-the-tag-ids-and-nothing-else). If the browser reads it without a token, allow `find` on that type for the Public role.[^8] Store IDs, never whole scripts: a text field printed as raw code lets any editor run JavaScript on the site.

Turn on Draft & Publish for the type. Strapi 5's REST API returns the published version unless you add `status=draft`,[^2] so an ID that is still being edited stays off the live site.

## Check it is live

Test the deployed site, not the Strapi address. Then open Preview from an entry and confirm in the Network tab that the tag does not load, for the draft and for the published version.
