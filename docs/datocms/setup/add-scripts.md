---
title: Add scripts and tags
summary: DatoCMS renders no pages, so tags go in your front end; switch them off in draft mode, where editors browse your site and text carries hidden data.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/general-concepts/how-your-website-and-datocms-work-together
    quotes:
      - "DatoCMS is NOT a webhost, and we do not hold any of your frontend or backend code."
  - url: https://www.datocms.com/docs/visual-editing
    quotes:
      - "Editors visit the website in draft mode"
      - "it brings a live preview of your website directly into the DatoCMS interface"
      - "embed invisible metadata into text fields"
      - "this invisible metadata is injected into the string values themselves"
      - "You enable this by passing these options when querying the CDA"
  - url: https://www.datocms.com/docs/next-js/setting-up-next-js-draft-mode
    quotes:
      - "Since Next.js 15, draftMode() is an async function that returns a Promise."
      - "The Web Previews plugin loads your site inside an iframe. Browsers block the default __prerender_bypass cookie in that context."
      - "re-sets the cookie with sameSite: 'none', secure: true and partitioned: true"
  - url: https://www.datocms.com/docs/content-link/how-to-use-content-link
    quotes:
      - "we're going to enable Content Link on every preview deployment of the website"
      - "it must be set to vercel-v1"
  - url: https://www.datocms.com/marketplace/plugins/i/datocms-plugin-web-previews
    quotes:
      - "side-by-side previews require it to allow both https://plugins-cdn.datocms.com and the exact origin from which editors access your DatoCMS project"
      - "Browsers check every ancestor in the nested iframe chain, so allowing only the plugin CDN is not sufficient."
      - "use your custom DatoCMS admin origin instead if your project has one"
      - "Click Visual Editing in the main navigation. Your website opens in draft mode"
  - url: https://www.datocms.com/docs/content-delivery-api/api-endpoints
    quotes:
      - "If no environment is specified, the primary environment is used."
      - "X-Environment: <ENVIRONMENT-NAME>"
      - "X-Include-Drafts: true"
      - "X-Visual-Editing: v1"
  - url: https://www.datocms.com/docs/content-modelling/single-instance
    quotes:
      - "single-instance models allow just a single item to be edited in the administrative area"
  - url: https://www.datocms.com/docs/content-modelling/validations
    quotes:
      - "text must be a valid URL, email address or match a specified regular expression"
order: 1
---

DatoCMS only supplies content. It does not host your front end or hold its code, so no DatoCMS setting adds a tag to your public pages.[^1] Put the script in the layout of the site that displays the content.

## Switch tags off in draft mode

Editors look at your real site in two ways: directly, in draft mode, and inside DatoCMS through the Web Previews plugin, which loads it in an iframe.[^2] Both would count as visits. Use one condition for draft content and tags. From Next.js 15 on, `draftMode()` has to be awaited:[^3]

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

We have not run this sample against a live project.

The iframe needs one more step. Browsers block Next.js's draft cookie there, so the page loads as if draft mode were off, and the tag fires. Set the cookie again with `sameSite: 'none'`, `secure: true` and `partitioned: true`, as the DatoCMS starter kit does.[^3]

## Hidden characters in text

With visual editing on, DatoCMS hides data inside text fields as invisible characters.[^2] A title then looks right on screen, but a script that reads it sends a longer string that matches nothing in your reports. You get this data only if the request asks for it, with the `contentLink` option of DatoCMS's client or the header `X-Visual-Editing: v1`,[^6] so never send that for normal visitors.

Vercel's Content Link does the same through the header `X-Visual-Editing: vercel-v1`. DatoCMS's example turns it on for every preview deployment, not only in draft mode.[^4] On such a site, switch tags off for preview deployments as well.

## Security headers

If your site sends a `frame-ancestors` policy, previews stay blank unless it allows both of these. The browser checks every frame in the chain, so one is not enough:[^5]

- `https://plugins-cdn.datocms.com`
- the address where editors open the project, such as `https://your-project.admin.datocms.com`, or your custom admin domain

This does not affect tags. If you have a `script-src` policy, the tag's domain has to be allowed there.

## Keep test content out of reports

Each API request reads the primary environment unless it has an `X-Environment` header, and published records unless it has `X-Include-Drafts`.[^6] These headers change the content and nothing else. A staging site that reads a sandbox still loads production tags unless you give it a different ID. Set tag IDs per deployment, in environment variables.

If staff need to change an ID themselves, use a single-instance model, which holds exactly one record,[^7] with a plain text field and a pattern validation.[^8] Store the ID, not a script.

## Check it is live

Test the public site in a private window. If you use the Web Previews plugin, then click **Visual Editing** in the DatoCMS navigation[^5] and confirm in the browser's Network tab that the tag is absent.
