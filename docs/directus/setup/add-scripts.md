---
title: Add scripts and tags
summary: "Directus does not render your website, so scripts belong in the front end that reads from it."
status: reviewed
checked: 2026-12-16
sources:
  - https://directus.com/docs/guides/content/live-preview
  - https://directus.com/docs/guides/content/visual-editor/studio-module
  - https://directus.com/docs/configuration/theming
  - https://directus.com/docs/cloud/configuration/custom-extensions
order: 1
---

Add third-party scripts to the layout of the site that uses the Directus API, such as your Next.js, Nuxt, Astro or SvelteKit project. No setting in Directus puts a script on the public site.

What Directus does affect is how that site behaves when editors look at it.

## Keep editors out of your data

Live Preview and the Visual Editor load your real website in a frame inside the Data Studio. Every script on the site runs there too, so previews count as visits. Skip tags when the page is framed:

```html
<script>
  if (window.self === window.top) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }
</script>
```

If your preview URLs carry a marker such as `?preview=true`, test for that instead. It also catches previews opened in a new tab.

## If the preview is blank

Two Content-Security-Policy headers must agree:

- In Directus, set `CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC` to your website's address.
- On the website, send `Content-Security-Policy: frame-ancestors 'self' <your-directus-url>`.

A stricter policy added to the website later can break the preview.

## Store tag IDs as content

If editors should control an ID, keep it in a collection and read it when the site builds or renders. Store the ID, not a block of script: anyone who can edit a script field can run code on your site.

## The Data Studio itself

The studio's theming settings accept custom CSS. Adding your own JavaScript there takes an extension. On Directus Cloud, custom extensions are an Enterprise feature that you request from support.

## Check that it is live

Open the public site, not the preview, and look for the request in the browser's network panel.
