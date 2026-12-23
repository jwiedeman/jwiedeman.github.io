---
title: Add scripts and tags
summary: Scripts belong in the front end, not in Kontent.ai; leave them out of the preview deployment that live preview loads in an iframe.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/preview/preview-configuration/typescript
    quotes:
      - "you need two separate instances of your app"
      - "This instance serves content via preview.example.org URL"
      - "Because your app will be loaded and sandboxed in an <iframe> within Kontent.ai"
      - "frame-ancestors https://app.kontent.ai"
      - "SameSite=None; Secure"
      - "you need to set sandbox directives using the Content-Security-Policy header"
      - "allow-forms allows submitting forms, allow-downloads allows downloads after users click a link"
  - url: https://kontent.ai/learn/docs/preview/activate-live-preview
    quotes:
      - "Go to Environment settings > General."
      - "In the Live preview card, click Activate live preview."
      - "With spaces, you can run multiple websites in one project."
  - url: https://kontent.ai/learn/docs/environments
    quotes:
      - "cloning a new environment means creating an exact copy of the source environment"
      - "Content & assets – assets, content items along with their versions"
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - "Next.js will ensure the script will only load once, even if a user navigates between multiple pages."
  - url: https://nextjs.org/docs/app/guides/environment-variables
    quotes:
      - "all NEXT_PUBLIC_ variables will be frozen with the value evaluated at build time"
  - url: https://nextjs.org/docs/app/guides/draft-mode
    quotes:
      - "const { isEnabled } = await draftMode()"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-elements
    quotes:
      - "Only the documented HTML attributes are supported."
      - "At the top level, only the following elements are allowed"
  - url: https://kontent.ai/learn/docs/apis/delivery-api
    quotes:
      - "Use Delivery API to deliver large amounts of content to your website or app."
order: 1
---

Kontent.ai delivers content to your application through an API.[^8] It never draws a page, so it has no template or setting for scripts. Put them in the shared layout of the application that displays the content.

## Keep previews out

Kontent.ai recommends two instances of your app: the public one, and one at an address such as `preview.example.org` that reads unpublished content.[^1] That gives you a clean switch: turn scripts on only in the public one.

In Next.js, with `NEXT_PUBLIC_LOAD_TAGS=true` set on the public deployment only:

```tsx
// app/layout.tsx
import Script from 'next/script';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.NEXT_PUBLIC_LOAD_TAGS === 'true' && (
          <Script src="https://example.com/tag.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
```

`NEXT_PUBLIC_` values are fixed when the site is built, so each deployment needs its own build.[^5]

If one deployment serves both, editors see drafts through Next.js draft mode. Read `isEnabled` from `draftMode()` and leave the script out when it is true.[^6]

## What live preview does to scripts

Live preview loads your site in a sandboxed iframe inside Kontent.ai.[^1] It is switched on at **[[fact:kontent-ai#live_preview_path]]**.[^2] This matters if you need a script to run there, for example to test a chat widget. Kontent.ai lists these requirements:[^1]

- Your site must allow the frame: `Content-Security-Policy: frame-ancestors https://app.kontent.ai`.
- Cookies are third-party cookies in that frame. They need `SameSite=None; Secure`, and the browser must allow them.
- Opening external links, sending forms and downloading files need sandbox directives in the same header, such as `allow-forms`.

Open the preview address in its own tab to test without those limits.

## Storing IDs as content

A settings item can hold a tag ID for editors to change. Plan for two things:

- With **spaces**, one project can run several websites.[^2] Give each its own settings item, or they share an ID.
- A cloned **environment** is a full copy, content included.[^3] A development environment then carries the production ID until someone changes it.

Keep the value to an ID. Rich text accepts only a fixed list of HTML tags, and `<script>` is not on it.[^7] Do not work around that by storing code in a plain text element and printing it unescaped: any author could then run code on the site.

## Check that it is live

Look for the script in the Network tab on the public address. Then open the same item in live preview and confirm that it is absent. Next, follow a link within the site: Next.js loads a layout script only once, even when the visitor moves between pages,[^4] so check that the tool notices the new address.
