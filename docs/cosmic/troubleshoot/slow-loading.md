---
title: Slow loading
summary: Resize images through the imgix address, read with the bucket key so the cache works, and ask only for the fields a page shows.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cosmicjs.com/docs/api/media
    quotes:
      - "The image is full size and not optimized:"
      - "imgix is included with every Cosmic account."
      - "Using imgix, we can create an optimized thumbnail by adding ?w=100&auto=format,compress to the end of the URL"
      - "imgix URL (used for image processing and optimizations)."
  - url: https://docs.imgix.com/apis/url/auto/auto
    quotes:
      - "The auto=format logic will attempt to serve images in AVIF when supported."
      - "This includes setting the quality standard (q) to 45"
      - "The default quality standard can be overridden by using the q parameter."
  - url: https://www.cosmicjs.com/docs/frameworks/Nextjs
    quotes:
      - "?w=500&auto=format,compression"
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/CHANGELOG.md
    quotes:
      - "use `media.url` (CDN) to display them, since imgix does not serve SVG"
  - url: https://www.cosmicjs.com/docs/api/authentication
    quotes:
      - "Every request made with an API token skips the CDN cache and counts as an uncached API request."
      - "Cached reads are metered at a tenth of the uncached rate"
      - "For public reads from a website or app, use the Bucket read key."
  - url: https://www.cosmicjs.com/docs/api/objects
    quotes:
      - "Remove to see all Object properties."
      - "The depth of Object references using Object Relationship Metafields."
      - "Circular reference is prohibited. Default 0"
      - "is more efficient than large skip offsets for paging through large collections"
      - "Limit the number of Objects returned."
      - "Default 1000"
  - url: https://www.cosmicjs.com/docs/api/request-limits
    quotes:
      - "all Cosmic requests and responses have a size limit of 6MB"
      - "Endpoints have a timeout limit of 30 seconds."
      - "adding Accept-Encoding: gzip can dramatically reduce response time and size"
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/utils/addFullMedia.ts
    quotes:
      - "return Promise.all(response.map((item) => processItem(item)));"
      - "const mediaData = await fetchMediaData(cosmic, mediaFiles, props);"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "you can use the loaderFile configuration in next.config.js to configure every instance of next/image in your application"
      - "loader: 'custom',"
order: 3
---

If the main picture is late, start with images. If the server answers slowly, look at the API requests. [LCP](doc:concepts/web-performance/lcp) shows how to tell which it is.

## Images arrive at full size

Every media file comes back with two addresses, `url` and `imgix_url`. Neither is resized until you add parameters to `imgix_url`:[^1]

```text
https://imgix.cosmicjs.com/FILE_NAME.jpg?w=1200&auto=format,compress
```

`auto=format` sends AVIF or WebP to browsers that accept them. `auto=compress` also lowers the quality setting to 45, so add your own `q` if photos look rough.[^2]

Two traps:

- **Check the spelling.** Cosmic's own Next.js guide uses `auto=format,compression`.[^3] The value in the imgix documentation is `compress`.[^2]
- **Use `url` for SVG files.** The SDK's changelog says imgix does not serve them.[^4]

In Next.js, imgix can do the resizing instead of your own server. In the `images` section of `next.config.js`, set `loader` to `custom` and `loaderFile` to a file like this one. Every `next/image` then uses it.[^9] We have not run this against a live bucket:

```js
// cosmic-image-loader.js
'use client';

export default function cosmicImageLoader({ src, width, quality }) {
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('auto', 'format,compress');
  if (quality) url.searchParams.set('q', String(quality));
  return url.href;
}
```

This expects full `imgix_url` addresses. Images from your own `public` folder would need a separate branch.

## Requests that miss the cache

Requests made with a project API token always skip Cosmic's cache. They are slower, and they are billed as uncached, at ten times the cached rate. For public pages, use the bucket read key.[^5] A site that slowed down after moving to tokens probably has this problem.

## Responses that are too big

Without `.props()`, a request returns every field of every object, and a list returns up to 1,000 objects.[^6] Name the fields and set a limit:

```js
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['title', 'slug', 'metadata.image', 'metadata.excerpt'])
  .limit(12);
```

- `.depth()` pulls in related objects, and the API default is 0.[^6] Use the lowest number that gives you what the page shows.
- To page through a large collection, use `.after()` with the last object's ID. Cosmic calls it more efficient than a large `.skip()`.[^6]
- Responses over 6 MB fail, and so do requests that take over 30 seconds.[^7]
- If you call the API without Cosmic's SDK, send `Accept-Encoding: gzip`.[^7]

## A list that makes a request per item

The SDK can add alt text and dimensions to images with `.options({ media: ... })`. Its code does this with a second request for each object that has media.[^8] On a list of 50 posts, that is up to 50 extra requests. Use it for single pages, and see [layout shift](doc:cosmic/troubleshoot/layout-shift) for lists.

## Fetching in the browser

If the page asks Cosmic for content after it loads, the visitor waits for your JavaScript, then for the API, then for the image. Fetch on the server or at build time. That also keeps the read key private, which matters because [it can read drafts](doc:cosmic/admin/access-overview).
