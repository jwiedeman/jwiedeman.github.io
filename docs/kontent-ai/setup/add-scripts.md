---
title: Add scripts and tags
summary: Scripts belong in the front end, not in Kontent.ai; leave them out of the preview deployment that live preview loads in an iframe.
status: reviewed
checked: 2026-12-16
sources:
  - https://kontent.ai/learn/docs/preview/preview-configuration/typescript
  - https://kontent.ai/learn/docs/preview/activate-live-preview
  - https://kontent.ai/learn/develop/environments/what-are-environments
  - https://nextjs.org/docs/app/api-reference/components/script
order: 1
---

Kontent.ai delivers content through an API and never draws a page. There is no template or setting for scripts. Put them in the shared layout of the application that displays the content.

## Keep previews out

Kontent.ai asks for preview addresses such as `https://preview.example.org`, so most projects run a second deployment of the site that reads draft content. That gives you a clean switch: turn scripts on only in the public deployment.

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

`NEXT_PUBLIC_` values are fixed when the site is built. Each deployment needs its own build.

If one deployment serves both, draft mode is on for editors. Leave the script out whenever it is.

## What live preview does to scripts

Live preview loads your site in a sandboxed iframe inside Kontent.ai. It is switched on at **[[fact:kontent-ai#live_preview_path]]**. This matters if you need a script to run there, for example to test a chat widget:

- Your site must allow the frame: `Content-Security-Policy: frame-ancestors https://app.kontent.ai`.
- Cookies are third-party cookies in that frame. They need `SameSite=None; Secure`, and the browser must allow them.
- Pop-ups, forms and downloads are blocked unless the sandbox directives allow them.

Open the preview address in its own tab to test without those limits.

## Storing IDs as content

A settings item can hold a tag ID for editors to change. Two things to plan for:

- With **spaces**, one project can run several websites. Give each its own settings item, or they share an ID.
- Cloned **environments** copy the item. A development environment then carries the production ID until someone changes it.

Keep the value to an ID. Script code stored in an element is delivered as text, and printing it unescaped lets any author run code on the site.

## Page changes

Frameworks such as Next.js change pages without a reload, so the script runs once per visit. Check that the tool notices address changes.

## Check that it is live

Look for the script in the Network tab on the public address. Then open the same item in live preview and confirm that it is absent.
