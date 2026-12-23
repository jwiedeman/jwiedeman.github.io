---
title: Slow loading (LCP)
summary: Load the main image early, serve images and video through DatoCMS's converters, and keep queries cacheable.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/datocms/react-datocms/blob/master/docs/image.md
    quotes:
      - "Disables lazy loading, and sets the image"
      - "It also implements lazy-loading through `IntersectionObserver`"
      - "It doesn't create any JS footprint."
      - "it's not recommended to use this component if you anticipate that the image may have an alpha channel with transparencies"
      - "instead of requesting `webpSrcSet`"
      - "If you don't request `srcSet`, the component will auto-generate"
      - "the latter will take precedence, so just avoid querying both fields at the same time"
  - url: https://github.com/datocms/react-datocms/blob/master/src/RSCImage/index.tsx
    quotes:
      - "`SRCImage` is kept as an alias for backwards compatibility"
      - "sizes ?? data.sizes ?? (priority ? undefined : 'auto, 100vw')"
  - url: https://www.datocms.com/docs/asset-api/images
    quotes:
      - "If you fetch this URL, you will be served the original asset."
      - "you should take care to reuse crops and sizes across your front-end"
  - url: https://www.datocms.com/docs/asset-api/asset-cdn-settings
    quotes:
      - "This is the default setting for newly-created DatoCMS projects."
      - "Attempts to serve images in AVIF, falling back to WebP, JPEG, or PNG based on browser support."
      - "Advanced Asset Settings are located within your \"Project settings\", under the \"Asset CDN settings\" section."
      - "Enabling this feature means that accessing a video's raw URL will result in a 422 error."
      - "This is enabled by default for newly-created DatoCMS projects"
  - url: https://www.datocms.com/docs/streaming-videos/how-to-stream-videos-efficiently
    quotes:
      - "which will typically consume several megabytes of bandwidth for every visitor"
      - "The video quality adapts automatically to the user’s connection"
  - url: https://www.datocms.com/docs/next-js
    quotes:
      - "perform the fetch on the Server"
  - url: https://www.datocms.com/docs/content-delivery-api/technical-limits
    quotes:
      - "Requests that exceed this limit are too long for the CDN to cache and will always be dynamic and rate-limited."
      - "GZIP-compressed & base64-encoded query size"
      - "means this query can NEVER be cached and will ALWAYS be subject to rate limits"
      - "indicates a cache miss, usually because it was the first time this particular request hit that data center"
      - "The result must stay within 12,000 bytes"
      - "This should only happen on error states"
  - url: https://www.datocms.com/docs/content-delivery-api/cache-tags
    quotes:
      - "these tags can trigger an immediate and precise cache invalidation"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "it has a default value of 100vw (the viewport width)"
order: 3
---

Find out first whether the page is waiting for its HTML or for its main image. [Largest Contentful Paint](doc:concepts/web-performance/lcp#split-the-time-into-four-parts) shows how to split the time. With DatoCMS it is most often the image.

## Load the main image early

The `<Image />` component in `react-datocms` waits for JavaScript before it loads anything: it watches for the image to scroll into view. That is wrong for the picture at the top of the page. Set `priority`, which turns off lazy loading and raises the image's fetch priority.[^1]

```jsx
import { RSCImage } from 'react-datocms';

<RSCImage
  data={post.coverImage.responsiveImage}
  priority
  sizes="(max-width: 800px) 100vw, 800px"
/>
```

`<RSCImage />` is the better choice for this image, because it adds no JavaScript to the page. Do not use it for transparent images: the blurred placeholder stays visible behind them.[^1] Some DatoCMS pages still call it `SRCImage`, which is the deprecated name for the same component.[^2]

Give `sizes` on a priority image, in the query or on the component. Lazy images fall back to `auto`, but priority ones have no fallback.[^2] The browser then assumes the image is as wide as the window[^9] and may fetch a file that is too large.

## Ask for the right file

A bare image address returns the file the editor uploaded, however large.[^3] Use `responsiveImage` with a width.

- **Format.** Ask for `auto: format`, which picks AVIF or WebP for each browser. DatoCMS advises against the older `webpSrcSet`, which cannot give AVIF.[^1] New projects apply `auto=format` to every image by default, but older ones may not. Check **Project settings → Asset CDN settings**.[^4]
- **Placeholder.** Ask for `base64` or `bgColor`, not both. The component uses only `base64`.[^1] On a page with dozens of images, `bgColor` keeps the HTML smaller.
- **Response size.** You can leave out `srcSet`, and the component builds it.[^1]
- **Sizes.** Use the same few crops across the site. Each new combination has to be made once before it is cached.[^3]

## Background video

An MP4 used as a background video costs every visitor several megabytes, whatever their connection. The streaming version adapts to it.[^5] New projects block direct links to uploaded videos, so those return error 422.[^4] If that breaks an old template, move it to streaming rather than turning the block off.

## Keep queries off the visitor's path

Fetch on the server,[^6] and cache the finished page. A query made in the browser starts only after your JavaScript has loaded. DatoCMS's cache tags can clear just the pages that a change affects,[^8] but in Next.js they need [an extra mapping](doc:datocms/troubleshoot/common-problems#nextjs-keeps-showing-old-content).

If pages are rendered on each request, look at the headers of the API response:[^7]

| Header | Meaning |
|---|---|
| `cf-cache-status: HIT` | Served from DatoCMS's cache |
| `cf-cache-status: MISS` | First request in that data center. The next one should be a hit |
| `cf-cache-status: DYNAMIC` | This query can never be cached |
| `cf-cache-status: BYPASS` | An error, sometimes with status 200. Read the body |
| `x-cacheable-on-cdn: false` | The query is too long to cache |

The length limit is 12,000 bytes, counted after gzip and base64 encoding.[^7] A page builder with one fragment for every block type is the likeliest way to reach it. Fetch the list of block types first, then only the fragments that page needs, or split the query.
