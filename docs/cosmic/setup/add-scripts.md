---
title: Add scripts and tags
summary: Add scripts in your front end's layout and skip them when a preview token is present; only Cosmic's own AI-built sites add a script for you.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.cosmicjs.com/docs/api/preview
  - https://www.cosmicjs.com/docs/how-to/preview-nextjs
  - https://www.cosmicjs.com/docs/insights/nextjs
order: 1
---

Cosmic holds content and returns it as JSON. Your own site draws the pages, so the script goes in that site's shared layout.

The one exception is **Cosmic Insights**, Cosmic's own analytics. Sites made with Cosmic's AI builder get its script added for them. Anywhere else you add it like any other script.

## Skip the dashboard preview

When an editor clicks **Preview**, the dashboard loads your real site in a side pane and adds `preview_token` to the address. Your scripts run there too, so editors count as visitors.

Check for the token on the server. Cosmic's recommended setup stores it in an `httpOnly` cookie called `cosmic_preview`, which browser JavaScript cannot read.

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

- Reading a cookie in the layout makes every page render on request. If you depend on static pages, give previews their own deployment without the script.
- The cookie exists only if your preview route sets it. If your site reads the token from the address alone, the layout cannot see it. Test for `preview_token` in the browser's address instead.

A token lasts [[fact:cosmic#preview_token_life]]. Match the cookie's life to it, or your own browser stays out of the data long after you finish editing.

## Frames and Content-Security-Policy

The preview pane works only if the site allows it: `frame-ancestors 'self' https://app.cosmicjs.com https://*.cosmicjs.com`, with no `X-Frame-Options: DENY`. When you tighten the policy for a new script, add the script's domain to `script-src` and leave that line alone. If framing is blocked, the dashboard still offers to open the preview in a new tab.

## Storing IDs in Cosmic

Put a tag ID in an object of a settings type and fetch it in the layout, on the server. If you keep staging content in a second bucket, give it a different ID. Copying the object copies the production one.

Never put the bucket's **write key** in browser code to make a script work. It can change and delete content.

## Page changes

Most front ends used with Cosmic change pages without reloading, so a script runs once per visit. Check that the tool follows address changes.

## Check that it is live

Load the public site and find the script in the Network tab. Then click **Preview** on an object and confirm that it is missing.
