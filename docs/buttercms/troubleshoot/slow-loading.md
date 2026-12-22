---
title: Slow loading (LCP)
summary: Resize ButterCMS images in the URL path, because ?w= does nothing, and fetch on the server with levels=1 and exclude_body for lists.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/api/image-api/image-transformations
    quotes:
      - "Add transformation tasks before the file ID:"
      - "Combine multiple transformations with forward slashes:"
      - "Modern browsers, highest compression"
  - url: https://www.filestack.com/docs/api/processing/
    quotes:
      - "do not enlarge if the dimensions of the provided image are already less than the specified width or height"
  - url: https://buttercms.com/docs/build-your-app/performance/cdn-global-delivery
    quotes:
      - "PNG/JPEG images are converted to WebP at upload time when the result is smaller (a one-time server-side step, not per-request browser detection)"
      - "Initial requests fetch content from the API and populate edge caches"
      - "Subsequent requests serve from the nearest location"
  - url: https://buttercms.com/docs/create-content/media-management/automatic-image-compression-webp
    quotes:
      - "ButterCMS uses content negotiation to serve the best format"
  - url: https://buttercms.com/docs/support/troubleshooting/common-errors-solutions
    quotes:
      - "https://cdn.buttercms.com/YOUR_IMAGE_ID?w=800"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "The default image optimization loader will write optimized images to disk"
      - "to configure every instance of next/image in your application"
      - 'In most cases, use loading="eager" for an above-the-fold image to disable lazy loading.'
  - url: https://buttercms.com/docs/core-concepts/field-types/media-field
    quotes:
      - "function HeroImage({ image }) {"
      - 'loading="lazy"'
  - url: https://buttercms.com/docs/build-your-app/performance/query-optimization
    quotes:
      - "Always use levels=1 for list operations"
      - "parameter drops the"
      - "ButterCMS has a 10MB response size limit."
      - "Reference fields return complete object data"
      - "levels=2 covers most page display scenarios"
  - url: https://buttercms.com/docs/api/concepts/authentication-api-tokens
    quotes:
      - "Preflight requests add latency and count toward your API limits."
order: 3
---

If the server answers slowly, look at the API calls. If it answers quickly and the main picture is late, look at the images. [LCP](doc:concepts/web-performance/lcp) shows how to tell the two apart.

## Ask for a smaller image

A media field returns the address of the full-size picture. To resize it, put tasks in the path, before the file ID, with a slash between them:[^1]

```
https://cdn.buttercms.com/resize=width:1200,fit:max/quality=value:80/output=format:webp/FILE_ID
```

**Do not use `?w=1200`.** One of Butter's support pages shows that form.[^5] When we tried it on 22 December 2026, the CDN ignored it and sent the original file.

Add `fit:max`, which stops small pictures from being enlarged.[^2] Without it, a 1440-pixel test image that we requested at 4000 pixels came back at 4000 pixels, and more than three times the original in bytes.

Choose the format yourself. Butter's pages disagree on this: one says that WebP conversion happens once, at upload, and only when the result is smaller,[^3] and another that each browser gets the best format.[^4] In our test the same file came back whatever the browser said it accepted. `output=format:avif` is available too and compresses further.[^1] Put it in a `<picture>` element with a fallback.

## Use Butter's resizing in Next.js

By default `next/image` downloads the picture and resizes it on your own server.[^6] A loader sends the browser straight to Butter's CDN:

```js
// butter-image-loader.js
'use client';

export default function butterLoader({ src, width, quality }) {
  const match = src.match(/^https:\/\/cdn\.buttercms\.com\/(?:.*\/)?([^/?#]+)/);
  if (!match) return src;
  return `https://cdn.buttercms.com/resize=width:${width},fit:max/quality=value:${quality || 75}/output=format:webp/${match[1]}`;
}
```

```js
// next.config.js
module.exports = {
  images: { loader: 'custom', loaderFile: './butter-image-loader.js' },
};
```

`loaderFile` applies to every `next/image` on the site.[^6] Pictures from elsewhere then go out unresized. If you have many, pass the function in the `loader` prop of the Butter images instead. We checked the addresses it builds against Butter's CDN, but did not run it in a Next.js project.

## Do not lazy-load the main image

Butter's sample code includes a `HeroImage` component with `loading="lazy"`.[^7] If you copied it, the main picture on your landing pages starts late. Use `loading="eager"` for the picture at the top.[^6]

## Fetch on the server, and ask for less

A page that calls Butter from the visitor's browser shows nothing until the script has loaded and the API has answered. Fetch on the server or during the build. If you must call from the browser, pass the token in the address and add no headers. An extra header makes the browser send a second request first, which takes time and counts toward your limit.[^9]

Butter keeps API answers on a CDN. The first request after a change is slower, because it goes to the origin.[^3] A cache in your own application hides that from visitors, and also [saves API calls](doc:buttercms/troubleshoot/common-problems#the-api-allowance-runs-out-early).

Then cut the response down:

- For a list of posts, add `exclude_body=true`. Otherwise every article comes with its full text.[^8]
- For a list of pages, add `levels=1`. The default of 2 returns the full content of everything each page refers to.[^8]
- A response cannot be larger than 10 MB.[^8] If you are anywhere near that, ask for fewer items at a time.
