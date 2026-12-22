---
title: Slow loading (LCP)
summary: Never print the plain asset URL, avoid resizing images twice in Next.js, and fetch from Contentful on the server with a small include depth.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/images/overview.md
    quotes:
      - "The Images API transforms images on-the-fly via URL parameters."
      - "Maximum dimension: 4000px."
      - "Supported formats: `jpg`, `png`, `webp`, `gif`, `avif`."
      - "80% quality (good balance of size and visual quality)"
      - "Resize on delivery"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "// Defaults to lazy"
      - "do not apply to images served by a custom loader"
      - 'In most cases, use loading="eager" for an above-the-fold image to disable lazy loading.'
      - "Starting with Next.js 16, the priority property is deprecated."
      - "The default image optimization loader will write optimized images to disk"
      - "to configure every instance of next/image in your application"
  - url: https://nextjs.org/docs/app/api-reference/config/next-config-js/images
    quotes:
      - "export default function contentfulLoader({ src, width, quality })"
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-html-renderer/src/index.ts
    quotes:
      - 'loading="lazy"'
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/includes-links.md
    quotes:
      - "`include=10` can return very large responses"
      - "for list views where you only need titles/slugs"
      - "to limit which fields are returned"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-preview/overview.md
    quotes:
      - "| Caching | CDN-cached, fast | No caching, slower |"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/localization.md
    quotes:
      - "significantly increases response size"
  - url: https://nextjs.org/docs/app/guides/draft-mode
    quotes:
      - "While an editor is in Draft Mode, cached or pre-rendered content is bypassed"
order: 3
---

If the server answers slowly, look at the queries. If it answers quickly and the main picture is late, look at the images. [LCP](doc:concepts/web-performance/lcp) shows how to tell the two apart.

Measure the public site in a private window. A preview is slower by design: the Preview API is not cached,[^6] and draft mode skips the caches in Next.js.[^8]

## Ask for a smaller image

Contentful changes an image only when the URL tells it to.[^1] A plain asset URL in an `<img>` sends whatever the editor uploaded, which may be a photo of many megabytes. Add parameters:

```
https://images.ctfassets.net/SPACE/ASSET/TOKEN/hero.jpg?w=1200&fm=webp&q=80
```

`w` goes up to 4000 pixels. `fm` accepts `webp` and `avif`, and Contentful suggests a quality of 80.[^1] You choose the format yourself, so to offer AVIF with a fallback, use a `<picture>` element with one source for each.

Editors do not need to prepare several sizes. Contentful's advice is to resize on delivery.[^1]

## Do not resize twice in Next.js

By default, `next/image` fetches the picture from Contentful, converts it on your own server or host and stores the result there.[^2] Contentful can already do that work. A loader sends the browser straight to Contentful's image servers. Next.js includes a Contentful example in its documentation.[^3] This version also handles addresses without `https:` and leaves other images alone:

```js
// contentful-image-loader.js
'use client';

export default function contentfulLoader({ src, width, quality }) {
  const full = src.startsWith('//') ? `https:${src}` : src;
  if (!/^https:\/\/images\.(eu\.)?ctfassets\.net\//.test(full)) return full;
  const url = new URL(full);
  url.searchParams.set('w', String(Math.min(width, 4000)));
  url.searchParams.set('fm', 'webp');
  url.searchParams.set('q', String(quality || 75));
  return url.toString();
}
```

```js
// next.config.js
module.exports = {
  images: { loader: 'custom', loaderFile: './contentful-image-loader.js' },
};
```

`loaderFile` applies to every `next/image` on the site.[^2] Images from elsewhere, including your own `public` folder, then go out unresized. If you have many of those, pass the function in the `loader` prop of the Contentful images instead.

## Load the main image first

`next/image` loads lazily unless told otherwise. Give the picture at the top `loading="eager"` and `fetchPriority="high"`. The older `priority` property is deprecated from Next.js 16.[^2]

Contentful's HTML renderer for Rich Text puts `loading="lazy"` on every embedded image.[^4] If an article opens with a picture inside the body, that picture is the main one and it starts late. Move it to its own image field, or [write a renderer](doc:contentful/troubleshoot/layout-shift#images-inside-rich-text) that treats the first image differently.

## Fetch less, and not from the browser

A page that calls Contentful from the visitor's browser cannot show anything until the script has loaded and the API has answered. Fetch on the server or at build time, so that the HTML arrives with its content.

Then cut the response down:

- Keep `include` low. A value of 10 can return a very large response. For a list of titles and links, use `include=0`.[^5]
- Name the fields you need with `select`.[^5]
- Do not ask for `locale=*` to build a page in one language. It makes the response much larger.[^7]
