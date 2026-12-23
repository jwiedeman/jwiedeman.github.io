---
title: Slow loading and layout shift
summary: Find out which requests miss Magnolia's page cache, check that templates serve resized images and not the originals, and print a width and height on them.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/cache-modules/cache-core/
    quotes:
      - By default, only parameters that start with utm_ are on the whitelist.
      - The request comes from a logged-in user.
      - Whitelisting a parameter doesn’t remove it from the cache key.
      - each value of a whitelisted parameter creates a separate cache entry
      - If cacheResponseThreshold is not set, or is 0 or less, the threshold is 500 kilobytes.
      - The cache doesn’t store responses larger than the threshold.
      - This policy flushes the whole cache when a publication or an unpublication finishes on the public instance.
      - add to it every custom workspace that does not affect the content of pages
      - The command doesn’t flush the imaging workspace, which isn’t technically a cache.
      - By default, every workspace can trigger a flush, except the workspaces listed under the excludedWorkspaces subnode.
      - cacheResponseThreshold 1000
      - On an author instance, the onAuthor voter bypasses the cache for every request
      - To limit how long the server cache keeps responses from a delivery endpoint, set timeToLive in seconds in the endpoint definition.
      - Every query parameter of the request is on the parameter whitelist.
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/directives/
    quotes:
      - On the author instance, the result on the page is an area bar and an end marker.
      - On the author instance, the directive renders a component toolbar.
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/high-performance-caching-modules/
    quotes:
      - Magnolia does not cache personalized content by default (CE), but you can cache it with the high performance caching modules in DX Core.
  - url: https://docs.magnolia-cms.com/product-docs/Administration/Troubleshooting/Cache-debugging/
    quotes:
      - info.magnolia.module.cache.filter.CacheFilter
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/high-performance-caching-modules/advanced-cache-dynamic-page-caching/
    quotes:
      - Every dynamic component needs to be requested separately.
      - "Operations Bundled: Extension"
      - rendering of a cached page with huge amount of dynamic components could be slower than excluding that page from cache
  - url: https://docs.magnolia-cms.com/product-docs/Developing/Templating/Template-scripts/How-to-work-with-images/How-to-work-with-images-using-damfn/
    quotes:
      - serves the original, unmodified asset and skips the imaging module entirely
      - Configure your image variations in a theme.
      - Once image variations are stored in the imaging workspace, they remain there.
      - <img src="${myMediumRendition.getLink()}"/>
      - If you define only height or width, the other property will be calculated using the aspect ratio of the original image.
      - If you define both height and width, the image will be sized down to the lower of the two and the rest will be cropped if necessary.
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/damfn/
    quotes:
      - If the Asset exists but the rendition is not defined, it returns the link to the default rendition which is the same as the original asset.
      - "width: ${myAssetMap.metadata.mgnl.width}"
      - The existance of the metadata submaps (see lines 7, 8) depends on the implementation
      - You should always check for existence of assets or provide a fallback when using the getAssetMap method.
  - url: https://docs.magnolia-cms.com/imaging/developers/configure/
    quotes:
      - This means that once the system generates an image, you keep getting the same cached image on subsequent requests.
      - in the imaging workspace and in the actual cache like any other page or document
      - Supported formats are bmp, gif, jpeg, png, and webp.
      - the request is canceled, and a 503 Service Unavailable HTTP response is returned
      - generate images in the same format as the source image
      - /.imaging (which is the Imaging servlet default path)
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/marketing-tags-app/
    quotes:
      - "beginning of the body: right after the opening <body> element"
  - url: https://docs.magnolia-cms.com/product-docs/Developing/headless/spa-development/personalization-of-headless-SPA-projects/
    quotes:
      - the endpoint will only return the winning variants where the Choose audience configuration matches the current request
      - It does not know or have to do anything about the personalization.
  - url: https://docs.magnolia-cms.com/rest/api/delivery-endpoint/
    quotes:
      - The property is deprecated since module version 4.0.2.
      - Caching behavior for endpoints should be instead managed centrally via the Cache modules.
---

Test the public instance, logged out. The author instance never uses the page cache, and neither does a logged-in user, so both look slower than what visitors get.[^1] The author instance also adds a bar for editors to every area and component,[^2] which changes the height of the page and makes a layout shift score meaningless. [Largest Contentful Paint](doc:concepts/web-performance/lcp) and [Cumulative Layout Shift](doc:concepts/web-performance/cls) explain the metrics.

## Requests that skip the page cache

A public instance caches pages without any setup. These requests are rendered from scratch each time:[^1]

- **URLs with a query parameter that is not on the whitelist.** By default only names starting with `utm_` are. A click from an ad that carries `gclid` or `fbclid` therefore gets the slowest version of your landing page.
- **Requests from logged-in users**, such as members of a public site.
- **Pages over the size limit.** The limit is `cacheResponseThreshold`, measured before compression. The documented configuration sets 1000 KB, and it is 500 KB if the setting is missing.

Pages with personalized content are not cached by default either. DX Core has extra modules for that.[^3]

Adding `^gclid$` to the whitelist, under `cachePolicy/shouldBypassVoters/deny/parameters/whitelist`, does not help much by itself. The parameter stays in the cache key, so each value gets its own copy.[^1] Click IDs are unique, so every visit would still be a miss and would fill the cache. If a CDN or proxy sits in front, have it ignore those parameters in its own cache key and drop them from the request to Magnolia. The browser still sees them in the address, so tracking works.

To confirm a miss, [log the cache's decisions](doc:magnolia/troubleshoot/common-problems#published-but-the-live-page-is-old) and look for `bypass`.[^4]

## Slow just after publishing

Each publication empties the whole page cache on the public instance,[^1] and the next visitor to every page waits for it to render. A newsroom that publishes every few minutes may rarely have a warm cache. Three things help:

- Publish in batches rather than page by page.
- Add custom workspaces that never affect pages to `excludedWorkspaces` under `flushPolicy/policies/flushAll`, so that publishing them flushes nothing.[^1]
- Let a CDN hold pages for a short time to absorb the misses.

Dynamic page caching, which Magnolia lists as an extension, keeps the static part of a page and renders only marked components. Each of those is a separate request, and Magnolia warns that a page with very many can end up slower than an uncached one.[^5]

## Originals served in place of resized images

Resized versions, called variations or renditions, are defined in the theme.[^6] Two mistakes send the original upload with no error:

- The template calls `getLink()` on the asset, or `damfn.getAssetLink(itemKey)` with no variation name. The original skips resizing entirely.[^6]
- The variation name is misspelled or missing from the theme. Magnolia falls back to the original.[^7]

Look at the main image's URL in the browser. A resized image comes from `/.imaging/`;[^8] if yours does not, fix the template before anything else.

Magnolia can output WebP, but the theme's generator keeps the format of the upload, so a JPEG stays a JPEG unless you configure otherwise.[^8]

A variation is created on request and then stored,[^8] so the first visitor pays for it. Stored images survive a cache flush.[^1] After you change a variation's size, delete the old ones from the `imaging` workspace[^6] and then flush the page cache, which holds a second copy.[^8] Otherwise visitors keep getting them. If images return 503 under load, requests are waiting too long for the limits you set in `magnolia.imaging.*`.[^8]

## Images without dimensions move the page

Magnolia's own examples print an image with `src` only.[^6] Templates copied from them give the browser no size to reserve. If the variation sets both width and height with cropping on, every result has the same shape,[^6] so print those two numbers. If it sets only one, the result follows the shape of the original,[^6] so print the original's size from the asset's metadata.[^7] Those numbers are larger than the picture on the page, but the browser needs only the ratio, provided your CSS sets `height: auto`:

```html
[#if content.image?has_content && damfn.getAsset(content.image)?has_content]
  [#assign meta = (damfn.getAssetMap(content.image).metadata.mgnl)!{}]
  <img src="${damfn.getAssetLink(content.image, "medium")}"
       [#if meta.width?? && meta.height??]width="${meta.width?c}" height="${meta.height?c}"[/#if] alt="">
[/#if]
```

This was written from the documentation and not run on a Magnolia instance. `medium` stands for a variation in your theme. Add `fetchpriority="high"` for the main image. The checks matter, because `getAssetMap` is not safe with a missing asset, and assets from an outside provider may have no size metadata.[^7]

## Other content that moves

- **Banners from marketing tags.** In DX Core, editors can add a tag at the beginning of the body without a developer.[^9] One that inserts a banner there pushes the whole page down. Ask for banners that overlay the page, or reserve their height in the template.
- **Personalization** is not a cause by itself. In headless projects the delivery endpoint returns only the variant that matches the request, and the front end just renders it.[^10] If personalized content jumps, look for a front end that fetches it after the first render, or for a separate testing tool.

## Headless sites

REST delivery responses go through the same page cache on public instances, under the same rules.[^1] A front end that adds its own parameter to each call, such as `lang`, gets no caching until you whitelist it. That works well here, because the values repeat. To limit how long responses are kept, Magnolia's cache page says to set `timeToLive` on the endpoint.[^1] Its REST reference calls that property deprecated since REST module 4.0.2 and points to the Cache module instead,[^11] so do not build on it.
