---
title: Slow loading (LCP)
summary: Find out which requests miss Magnolia's page cache, then check that templates serve resized images and not the originals.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/cache-modules/cache-core/
    quotes:
      - 'By default, only parameters that start with utm_ are on the whitelist.'
      - 'The request comes from a logged-in user.'
      - 'Whitelisting a parameter doesn’t remove it from the cache key.'
      - 'each value of a whitelisted parameter creates a separate cache entry'
      - 'If cacheResponseThreshold is not set, or is 0 or less, the threshold is 500 kilobytes.'
      - 'The cache doesn’t store responses larger than the threshold.'
      - 'This policy flushes the whole cache when a publication or an unpublication finishes on the public instance.'
      - 'add to it every custom workspace that does not affect the content of pages'
      - 'The command doesn’t flush the imaging workspace, which isn’t technically a cache.'
      - 'By default, every workspace can trigger a flush, except the workspaces listed under the excludedWorkspaces subnode.'
      - 'cacheResponseThreshold 1000'
      - 'On an author instance, the onAuthor voter bypasses the cache for every request'
      - 'To limit how long the server cache keeps responses from a delivery endpoint, set timeToLive in seconds in the endpoint definition.'
      - 'Every query parameter of the request is on the parameter whitelist.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/high-performance-caching-modules/
    quotes:
      - 'Magnolia does not cache personalized content by default (CE), but you can cache it with the high performance caching modules in DX Core.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/high-performance-caching-modules/advanced-cache-dynamic-page-caching/
    quotes:
      - 'Every dynamic component needs to be requested separately.'
      - 'Operations Bundled: Extension'
      - 'rendering of a cached page with huge amount of dynamic components could be slower than excluding that page from cache'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/damfn/
    quotes:
      - 'If the Asset exists but the rendition is not defined, it returns the link to the default rendition which is the same as the original asset.'
  - url: https://docs.magnolia-cms.com/product-docs/Developing/Templating/Template-scripts/How-to-work-with-images/How-to-work-with-images-using-damfn/
    quotes:
      - 'serves the original, unmodified asset and skips the imaging module entirely'
      - 'Configure your image variations in a theme.'
      - 'Once image variations are stored in the imaging workspace, they remain there.'
  - url: https://docs.magnolia-cms.com/imaging/developers/configure/
    quotes:
      - 'This means that once the system generates an image, you keep getting the same cached image on subsequent requests.'
      - 'in the imaging workspace and in the actual cache like any other page or document'
      - 'Supported formats are bmp, gif, jpeg, png, and webp.'
      - 'the request is canceled, and a 503 Service Unavailable HTTP response is returned'
      - 'generate images in the same format as the source image'
      - '/.imaging (which is the Imaging servlet default path)'
  - url: https://docs.magnolia-cms.com/product-docs/Administration/Troubleshooting/Cache-debugging/
    quotes:
      - 'info.magnolia.module.cache.filter.CacheFilter'
  - url: https://docs.magnolia-cms.com/rest/api/delivery-endpoint/
    quotes:
      - 'The property is deprecated since module version 4.0.2.'
      - 'Caching behavior for endpoints should be instead managed centrally via the Cache modules.'
order: 3
---

Test the public instance, logged out. The author instance never uses the page cache, and neither does a logged-in user, so both look slower than what visitors get.[^1] [Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric; this page covers what Magnolia adds to it.

## Requests that skip the page cache

A public instance caches pages without any setup. These requests are rendered from scratch each time:[^1]

- **URLs with a query parameter that is not on the whitelist.** By default only names starting with `utm_` are. A click from an ad that carries `gclid` or `fbclid` therefore gets the slowest version of your landing page.
- **Requests from logged-in users**, such as members of a public site.
- **Pages over the size limit.** The limit is `cacheResponseThreshold`, measured before compression. The documented configuration sets 1000 KB, and it is 500 KB if the setting is missing.

Pages with personalized content are not cached by default either. DX Core has extra modules for that.[^2]

Adding `^gclid$` to the whitelist, under `cachePolicy/shouldBypassVoters/deny/parameters/whitelist`, does not help much by itself. The parameter stays in the cache key, so each value gets its own copy.[^1] Click IDs are unique, so every visit would still be a miss and would fill the cache. If a CDN or proxy sits in front, have it ignore those parameters in its own cache key and drop them from the request to Magnolia. The browser still sees them in the address, so tracking works.

To confirm a miss, [log the cache's decisions](doc:magnolia/troubleshoot/common-problems#published-but-the-live-page-is-old) and look for `bypass`.[^7]

## Slow just after publishing

Each publication empties the whole page cache on the public instance,[^1] and the next visitor to every page waits for it to render. A newsroom that publishes every few minutes may rarely have a warm cache. Three things help:

- Publish in batches rather than page by page.
- Add custom workspaces that never affect pages to `excludedWorkspaces` under `flushPolicy/policies/flushAll`, so that publishing them flushes nothing.[^1]
- Let a CDN hold pages for a short time to absorb the misses.

Dynamic page caching, which Magnolia lists as an extension, keeps the static part of a page and renders only marked components. Each of those is a separate request, and Magnolia warns that a page with very many can end up slower than an uncached one.[^3]

## Originals served in place of resized images

Resized versions, called variations or renditions, are defined in the theme.[^5] Two mistakes send the original upload with no error:

- The template calls `getLink()` on the asset, or `damfn.getAssetLink(itemKey)` with no variation name. The original skips resizing entirely.[^5]
- The variation name is misspelled or missing from the theme. Magnolia falls back to the original.[^4]

Look at the main image's URL in the browser. A resized image comes from `/.imaging/`;[^6] if yours does not, fix the template before anything else. This fragment assumes a variation called `hero` in your theme, and was not run on a Magnolia instance:

```html
[#if content.image?has_content]
  [#assign hero = damfn.getRendition(content.image, "hero")!]
  [#if hero?has_content]
    <img src="${hero.link}" width="1600" height="900" alt="" fetchpriority="high">
  [/#if]
[/#if]
```

Magnolia can output WebP, but the theme's generator keeps the format of the upload, so a JPEG stays a JPEG unless you configure otherwise.[^6]

A variation is created on request and then stored,[^6] so the first visitor pays for it. Stored images survive a cache flush.[^1] After you change a variation's size, delete the old ones from the `imaging` workspace[^5] and then flush the page cache, which holds a second copy.[^6] Otherwise visitors keep getting them. If images return 503 under load, requests are waiting too long for the limits you set in `magnolia.imaging.*`.[^6]

## Headless sites

REST delivery responses go through the same page cache on public instances, under the same rules.[^1] A front end that adds its own parameter to each call, such as `lang`, gets no caching until you whitelist it. That works well here, because the values repeat. To limit how long responses are kept, Magnolia's cache page says to set `timeToLive` on the endpoint.[^1] Its REST reference calls that property deprecated since REST module 4.0.2 and points to the Cache module instead,[^8] so do not build on it.
