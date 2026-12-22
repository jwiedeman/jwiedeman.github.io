---
title: Add scripts and tags
summary: Add scripts in your front end's layout and skip them when an editor is previewing. Only sites built with Cosmic's AI builder get a script added for them.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cosmicjs.com/docs/insights
    quotes:
      - "If your app is built or deployed via Cosmic AI Build, the tracker is injected automatically."
      - "Drop one tag in your <head>:"
  - url: https://www.cosmicjs.com/docs/dashboard/buckets
    quotes:
      - "Click Preview on an Object to open the live site in a split pane next to the editor."
      - "Cosmic issues a one-hour preview token and appends it to the URL."
      - "Objects: title, content, Metafields, thumbnail, status, and slug."
  - url: https://www.cosmicjs.com/docs/api/preview
    quotes:
      - "Set an httpOnly cookie when preview_token is on the query string."
      - "Your server reads the token (query string or cosmic_preview cookie)"
      - "The token is bound to one Bucket and expires after one hour."
      - "Use SameSite=None; Secure so the cookie works inside the dashboard iframe on app.cosmicjs.com."
      - "Do not send X-Frame-Options: DENY."
      - "If the site blocks iframes, the dashboard still offers Open in new tab."
  - url: https://nextjs.org/docs/app/api-reference/functions/cookies
    quotes:
      - "Without Cache Components, using cookies in a layout or page opts the route into dynamic rendering."
      - "Calling it outside a boundary prevents the route from being prerendered."
  - url: https://nextjs.org/docs/app/api-reference/file-conventions/layout
    quotes:
      - "Layouts do not rerender on navigation, so they cannot access search params which would otherwise become stale."
  - url: https://www.cosmicjs.com/docs/how-to/preview-nextjs
    quotes:
      - "Set Content-Security-Policy: frame-ancestors 'self' https://app.cosmicjs.com https://*.cosmicjs.com."
  - url: https://www.cosmicjs.com/docs/api/authentication
    quotes:
      - "Never expose your Bucket write key in any client-side code."
  - url: https://www.cosmicjs.com/docs/insights/nextjs
    quotes:
      - "The tracker hooks history.pushState / popstate natively, so SPA navigations are captured"
  - url: https://www.cosmicjs.com/docs/dashboard/ai/website-widget
    quotes:
      - "In a single-page app, the browser runs a script URL only once."
      - "add the script when that route mounts and remove the chat element when it unmounts"
      - "makes the browser run it again"
      - "Requests from other origins are refused."
order: 1
---

Cosmic returns content as JSON and your own site draws the pages, so a script goes in that site's shared layout.

The one exception is Cosmic Insights, Cosmic's own analytics. Sites built or deployed with Cosmic's AI builder get its script added for them. Anywhere else you paste its tag into the `<head>` like any other.[^1]

## Skip the dashboard preview

When an editor clicks **Preview**, the dashboard loads your real site in a side pane, with a token added to the address.[^2] Your scripts run there too, so editors count as visitors.

Check for the token on the server. Cosmic's recommended setup copies it from the `preview_token` parameter into an `httpOnly` cookie called `cosmic_preview`,[^3] which browser JavaScript cannot read. In Next.js (we have not run this sample against a live bucket):

```tsx
// app/layout.tsx
import { cookies } from 'next/headers';
import Script from 'next/script';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const isPreview = (await cookies()).has('cosmic_preview');

  return (
    <html lang="en">
      <body>
        {children}
        {!isPreview && (
          <Script src="https://example.com/tag.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
```

Two limits:

- Reading a cookie in the layout stops Next.js from building the pages ahead of time.[^4] If you depend on static pages, give previews their own deployment without the script.
- The cookie exists only if your site sets it. If your pages read the token from the address instead, the layout cannot see it, because Next.js layouts have no access to the query string.[^5] In that case, test for `preview_token` in the browser's address before you load the script. That covers only the page the preview opened, because following a link normally drops the token.

A token lasts [[fact:cosmic#preview_token_life]].[^3] Give the cookie the same life, or your own browser stays out of the data long after you finish editing.

## Frames and Content-Security-Policy

The preview pane works only if the dashboard may frame your site. Cosmic asks for this policy, with no `X-Frame-Options: DENY`:[^6]

```text
Content-Security-Policy: frame-ancestors 'self' https://app.cosmicjs.com https://*.cosmicjs.com
```

When you tighten the policy for a new script, add the script's domain to `script-src` and leave `frame-ancestors` alone. If framing is blocked, editors can still open the preview in a new tab.[^3]

## Storing IDs in Cosmic

You can keep a tag ID in a settings object and fetch it in the layout, on the server. If staging content lives in a second bucket, give that bucket a different ID. Promoting the settings object to another bucket copies its field values,[^2] ID included.

Never put the bucket's write key in browser code to make a script work.[^7]

## Page changes

If your front end changes pages without reloading, a script runs once per visit. Cosmic Insights follows address changes by itself.[^8] Check that your other tools do: see [single-page apps](doc:concepts/tracking/spa-tracking).

Cosmic's chat widget is a special case. If it belongs on one route only, add its script when that route opens and remove the chat element when it closes. The browser runs a script address only once, so add a changing query string, such as `agent.js?mount=1712345678`, or the chat will not come back on the second visit to the route. It also refuses to answer from any site that is not on its allowed origins list.[^9]

## Check that it is live

Load the public site and find the script in the Network tab. Then click **Preview** on an object and confirm that it is missing.
