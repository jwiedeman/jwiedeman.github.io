---
title: Slow loading (LCP)
summary: Resize images with the Image Service, let your framework use it, and stop API requests from missing Storyblok's cache.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/api/image-service
    quotes:
      - "Appending /m/ is required for all subsequent Image Service operations. It converts the image to the WebP format (if supported by the browser)."
      - "for GIF images (including animated GIF images), only resizing is supported"
  - url: https://www.storyblok.com/docs/api/image-service/operations/resize
    quotes:
      - "Resize an image proportionally to a specific width by appending /m/WIDTHx0."
      - "supports a maximum resolution of 4,000 x 4,000 pixels"
      - "To prevent the upscaling of low-resolution images, append filters:no_upscale()."
  - url: https://www.storyblok.com/docs/api/image-service/operations/quality
    quotes:
      - "The default compression rate is quality(80)."
      - "Setting high values, such as quality(100), will increase the file size beyond the original."
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "loaderFile allows you to use a custom image optimization service instead of Next.js."
      - "Starting with Next.js 16, the priority property is deprecated."
      - "In most cases, use loading=\"eager\" for an above-the-fold image to disable lazy loading. Add fetchPriority=\"high\""
  - url: https://image.nuxt.com/providers/storyblok
    quotes:
      - "To use this provider you just need to specify the base URL of your service in Storyblok."
      - "If you do not define either width or height, the image will not be resized."
  - url: https://www.storyblok.com/docs/concepts/assets
    quotes:
      - "Images are served from different domains, depending on the space’s region."
      - "Europe https://a.storyblok.com, https://a2.storyblok.com"
      - "United States https://a-us.storyblok.com, https://a2-us.storyblok.com"
      - "This method only works with unmodified images. The asset URL doesn’t reflect changes in the following scenarios"
      - "demonstrates how to extract the width and height of an image from a Storyblok asset URL"
  - url: https://www.storyblok.com/docs/concepts/caching
    quotes:
      - "After a long period without requests, the server clears the cached variation, and the next request regenerates it."
      - "A Miss from cloudfront value means the CDN generated a variation for that request."
      - "The request has no cv parameter."
      - "The redirect itself reaches the backend and counts as an uncached request toward the rate limits, the API request quota, and traffic."
      - "Content: Content Delivery API responses for requests of published content, for up to seven days."
      - "the client stores the cv from the response in memory and reuses it for all subsequent calls"
  - url: https://www.storyblok.com/docs/concepts/traffic
    quotes:
      - "Asset delivery, including every variation that the Image Service generates (cached or not), measured in bytes."
  - url: https://www.storyblok.com/docs/api/content-delivery/v2/stories/the-story-object
    quotes:
      - "To return only specific fields of a content type, provide the field names as a comma-separated string."
      - "The response always returns _uid, component, and _editable"
  - url: https://www.storyblok.com/docs/technical-limits
    quotes:
      - "animated GIFs may fail to transform even within these dimensions"
order: 3
---

Storyblok affects loading speed in two places: the images it serves and the API calls your pages wait for. Start with the images. An asset address taken straight from the API returns the original upload at full size. What LCP measures and how to find the slow element is on [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Ask for a smaller image

Add `/m/` and a size to the end of the asset address. A height of `0` keeps the proportions:[^2]

```
https://a.storyblok.com/f/39898/3310x2192/e4ec08624e/demo-image.jpeg/m/800x0
```

We requested that public demo image on December 22, 2026:

| Request | Format | Size |
|---|---|---|
| Original address | JPEG | 552 KB |
| `/m/` | WebP | 167 KB |
| `/m/800x0` | WebP | 31 KB |

- `/m/` sends WebP to browsers that accept it,[^1] so you do not need a format filter for that.
- Quality is 80 by default. At 100 the file can end up larger than the original.[^3]
- Small originals are enlarged unless you add `/filters:no_upscale()`. Output stops at 4,000 by 4,000 pixels.[^2]
- GIFs can only be resized,[^1] and an animated one may fail even at that,[^10] so convert a heavy animation to video.

## Let your framework build the addresses

In Next.js, a custom loader makes `next/image` use Storyblok instead of its own optimizer.[^4] Set `loader: 'custom'` and `loaderFile` under `images` in `next.config.js`, then:

```js
// storyblok-loader.js
export default function storyblokLoader({ src, width, quality }) {
  if (!/^(https:)?\/\/a2?(-[a-z]+)?\.storyblok\.com\//.test(src) || /\.(svg|gif)$/i.test(src)) return src;
  return `${src}/m/${width}x0/filters:no_upscale():quality(${quality || 80})`;
}
```

The loader applies to every image in the project, so the first line leaves local files, SVGs and GIFs alone. We tested the address it produces, not a full Next.js build. Older tutorials add `priority` to the main image. Next.js 16 deprecated it, and its documentation now suggests `loading="eager"` with `fetchPriority="high"`.[^4]

Nuxt Image has a Storyblok provider. Set its `baseURL`, and give every image a width or height, because without either the image is not resized.[^5]

The asset domain depends on the region of the space. `a.storyblok.com` is Europe, and a US space uses `a-us.storyblok.com`.[^6] A `baseURL` or preconnect copied from an example can point at the wrong one.

## Reserve the space

The address contains the original width and height, `3310x2192` in the example above, so you can set both attributes without another request.[^6] This prevents the layout from jumping. The numbers are wrong if someone resized or replaced the file later.[^6]

## The first visitor waits

Each size is made on its first request, and Storyblok drops sizes nobody has asked for in a long time.[^7] Rarely visited pages therefore load their image slowly once, then quickly. Look at the `x-cache` response header: `Miss from cloudfront` means that request had to generate the image.[^7] Use a short list of widths, so that more visitors share each one.

Every image delivered counts toward your traffic allowance, cached or not.[^8] Smaller images use less of it.

## Stop API calls from missing the cache

If the server answers slowly before any image starts, look at how it calls the Content Delivery API:

- **Send `cv`.** A request without it is redirected to an address that has it, which adds a round trip and counts as uncached. The JavaScript client handles this after its first call; hand-written `fetch` code does not.[^7]
- **Do not request drafts in production.** The CDN caches published content only.[^7]
- **Fetch less.** `including_fields` limits each story's `content` to the fields a list page needs.[^9]

Storing the rendered page, by static generation or your own cache, removes the wait completely. The price is that you must [refresh it on publish](doc:storyblok/troubleshoot/common-problems#published-changes-do-not-appear).
