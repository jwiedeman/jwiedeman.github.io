---
title: Slow loading and layout shift
summary: Resize images through the imgix address, read with the bucket key so the cache works, ask only for the fields a page shows, and request image dimensions.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://www.cosmicjs.com/docs/api/media
    quotes:
      - "The image is full size and not optimized:"
      - imgix is included with every Cosmic account.
      - Using imgix, we can create an optimized thumbnail by adding ?w=100&auto=format,compress to the end of the URL
      - imgix URL (used for image processing and optimizations).
      - Image width in pixels. Available for images only.
      - Image height in pixels. Available for images only.
  - url: https://docs.imgix.com/apis/url/auto/auto
    quotes:
      - The auto=format logic will attempt to serve images in AVIF when supported.
      - This includes setting the quality standard (q) to 45
      - The default quality standard can be overridden by using the q parameter.
  - url: https://www.cosmicjs.com/docs/frameworks/Nextjs
    quotes:
      - ?w=500&auto=format,compression
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/CHANGELOG.md
    quotes:
      - use `media.url` (CDN) to display them, since imgix does not serve SVG
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - you can use the loaderFile configuration in next.config.js to configure every instance of next/image in your application
      - "loader: 'custom',"
  - url: https://www.cosmicjs.com/docs/api/authentication
    quotes:
      - Every request made with an API token skips the CDN cache and counts as an uncached API request.
      - Cached reads are metered at a tenth of the uncached rate
      - For public reads from a website or app, use the Bucket read key.
  - url: https://www.cosmicjs.com/docs/api/objects
    quotes:
      - Remove to see all Object properties.
      - The depth of Object references using Object Relationship Metafields.
      - Circular reference is prohibited. Default 0
      - is more efficient than large skip offsets for paging through large collections
      - Limit the number of Objects returned.
      - Default 1000
      - This is handy for getting media size, dimensions, alt text, metadata, etc.
      - Available only on the Cosmic JavaScript SDK.
      - ".options({ media: { props: 'alt_text,width,height' } })"
  - url: https://www.cosmicjs.com/docs/api/request-limits
    quotes:
      - all Cosmic requests and responses have a size limit of 6MB
      - Endpoints have a timeout limit of 30 seconds.
      - "adding Accept-Encoding: gzip can dramatically reduce response time and size"
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/utils/addFullMedia.ts
    quotes:
      - return Promise.all(response.map((item) => processItem(item)));
      - const mediaData = await fetchMediaData(cosmic, mediaFiles, props);
      - "name: { $in: filenames },"
  - url: https://docs.imgix.com/apis/rendering/size/fit
    quotes:
      - Resizes the image to fit within the width and height boundaries without cropping or distorting the image.
      - The default value is clip.
  - url: https://www.cosmicjs.com/docs/api/rich-text
    quotes:
      - It stores markdown prose interleaved with {{shortcode}} tokens
      - you provide a React component per Object type
---

If the main picture is late, start with images. If the server answers slowly, look at the API requests. If things move, go to [the last section](#when-the-page-jumps-while-loading). [LCP](doc:concepts/web-performance/lcp) shows how to tell which part is late.

## Images arrive at full size

Every media file comes back with two addresses, `url` and `imgix_url`. Neither is resized until you add parameters to `imgix_url`:[^1]

```text
https://imgix.cosmicjs.com/FILE_NAME.jpg?w=1200&auto=format,compress
```

`auto=format` sends AVIF or WebP to browsers that accept them. `auto=compress` also lowers the quality setting to 45, so add your own `q` if photos look rough.[^2]

Two traps:

- **Check the spelling.** Cosmic's own Next.js guide uses `auto=format,compression`.[^3] The value in the imgix documentation is `compress`.[^2]
- **Use `url` for SVG files.** The SDK's changelog says imgix does not serve them.[^4]

In Next.js, imgix can do the resizing instead of your own server. In the `images` section of `next.config.js`, set `loader` to `custom` and `loaderFile` to a file like this one. Every `next/image` then uses it.[^5] We have not run this against a live bucket:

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

Requests made with a project API token always skip Cosmic's cache. They are slower, and they are billed as uncached, at ten times the cached rate. For public pages, use the bucket read key.[^6] A site that slowed down after moving to tokens probably has this problem.

## Responses that are too big

Without `.props()`, a request returns every field of every object, and a list returns up to 1,000 objects.[^7] Name the fields and set a limit:

```js
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['title', 'slug', 'metadata.image', 'metadata.excerpt'])
  .limit(12);
```

- `.depth()` pulls in related objects, and the API default is 0.[^7] Use the lowest number that gives you what the page shows.
- To page through a large collection, use `.after()` with the last object's ID. Cosmic calls it more efficient than a large `.skip()`.[^7]
- Responses over 6 MB fail, and so do requests that take over 30 seconds.[^8]
- If you call the API without Cosmic's SDK, send `Accept-Encoding: gzip`.[^8]

## Fetching in the browser

If the page asks Cosmic for content after it loads, the visitor waits for your JavaScript, then for the API, then for the image, and everything below the placeholder moves when the answer arrives. Fetch on the server or at build time. That also keeps the read key private, which matters because [it can read drafts](doc:cosmic/admin/access-overview).

## When the page jumps while loading

The shift comes from your front end, but Cosmic has a part in one common cause: an image field in an object gives you addresses and no size, unless you ask.[^7] Without a width and height, the browser cannot save space for the picture. [CLS](doc:concepts/web-performance/cls) covers the causes that are the same everywhere, such as fonts and banners.

### Ask for the dimensions

Cosmic stores the width and height of every image.[^1] The JavaScript SDK adds them to the response when you ask. The REST API has no such option.[^7]

```js
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'hello-world' })
  .props(['title', 'slug', 'metadata'])
  .options({ media: { props: 'alt_text,width,height' } });

const image = post.metadata.image;
// image.imgix_url, image.width, image.height, image.alt_text
```

Put both numbers on the `<img>` tag and let CSS scale it with `height: auto`. The numbers describe the original file. That is fine after a resize by width alone, because the shape stays the same.

If you call the REST API directly, query the media endpoint for the file names and match the results yourself. The SDK does the same thing behind the scenes.[^9]

### Lists of cards

On a list, the SDK gets those dimensions with one extra request for each object that has media,[^9] so 50 posts can mean 50 more requests. For cards, it is cheaper to pick one shape and crop everything to it:

```html
<img src="https://imgix.cosmicjs.com/FILE_NAME.jpg?w=600&h=400&fit=crop&auto=format,compress"
     width="600" height="400" alt="">
```

Keep `fit=crop`. The default, `clip`, fits the image inside the box without cropping,[^10] so a tall photo comes back narrower than 600 pixels and the numbers on the tag are wrong.

### Images and embeds inside rich text

A rich text field is markdown with block tokens,[^11] and a markdown image has no place for a width or height. If editors put pictures in the text, set a size when you render them, or give editors a media field or an embedded object instead. For an embedded object you supply the component that draws it,[^11] so you control the space it takes.
