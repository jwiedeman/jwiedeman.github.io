---
title: Add scripts and tags
summary: Contentful does not render pages, so scripts go in your front end; what matters here is keeping preview visits out of the data.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.contentful.com/developers/docs/tutorials/preview/live-preview/
  - https://nextjs.org/docs/app/api-reference/components/script
order: 1
---

Contentful stores content and serves it through an API. It has no templates, no head field and no checkout. Put the script in the layout file of the site that reads from Contentful. In a Next.js app, for example:

```jsx
// app/layout.jsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.NEXT_PUBLIC_ENABLE_TAGS === 'true' && (
          <Script src="https://example.com/tag.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
```

Whether a click reloads the page, and any caching or security policy, depend on that front end and its host.

## Keep editors out of your data

Editors see the site through a preview. Live preview loads your site in an iframe inside the Contentful web app. Without a check, each of those loads counts as a visit.

- **Best:** run preview as its own deployment and leave the tag switched off there, as with the variable above.
- **If preview shares the production site:** decide on the server whether the request is in draft mode, and leave the script out.
- **As a backstop:** skip the tag when the page is framed. `window.self !== window.top` is true inside live preview.

If your site sends a Content Security Policy, it must include `frame-ancestors https://app.contentful.com`, or live preview shows nothing. Remove any `X-Frame-Options` header too. Cookies that your site needs inside the iframe must be set with `SameSite=None; Secure`. That includes the cookie your consent banner uses to remember a choice. Without it the banner can return on every load.

## Tag IDs as content

You can keep a container or account ID in a "Site settings" entry, so editors can change it without a deploy. Weigh the cost first:

- Anyone who can publish that entry can change what runs on the site. Limit it with a role.
- Store the ID only, never a block of script. Printing stored HTML into the page lets any editor run code.
- A static site picks up the change at the next build. Add a webhook to trigger one.
- Use different entries or environment variables for staging and production, or test traffic lands in the live account.

For most sites an environment variable is simpler.

## Check that it works

Load the public site and look for `tag.js` in the Network panel. Then open an entry in live preview and confirm that the request is absent.
