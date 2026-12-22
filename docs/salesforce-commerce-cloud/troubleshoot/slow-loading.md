---
title: Slow pages (LCP)
summary: Check first whether the page comes from the page cache, then which controller is slow, then the main image.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-troubleshooting-platform-performance.html
    quotes:
      - 'Grid-wide median responses for the most critical pipelines are:'
      - 'Search-Show : 400 ms'
      - 'Product-Show : 300 ms'
      - 'Home-Show : 90 ms'
      - 'Product-HitTile : 10 ms'
      - 'Code replication, code activation, and data replication clear the cache unless you specify not to in the job.'
      - 'Invalidating cache just before an expected sales peak.'
      - 'is expected to be much higher as it depends on network, browser rendering, and so on'
      - 'selecting Merchant Tools > Analytics > Reports and Dashboards'
      - 'Use the Technical tab to view the cache hit, cache miss, and cache miss and store of each controller.'
  - url: https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/caching-strategies-sk.html
    quotes:
      - 'The key is the full URL including query string and the value is the cached page.'
      - 'Configure this option in Business Manager by going to Administration > Feature Switches.'
      - 'identify endpoints that have a 100 percent cache miss rate'
      - 'adding a position parameter to product tiles in a search result, which causes ineffective tile caching'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-site-performance.html
    quotes:
      - 'It isn''t recommended to use unique parameters (such as customer IDs or email addresses) in the URLs embedded within your emails as this decreases the cache hit rate.'
      - 'Click App Launcher and then select Administration > Operations > Code Profiler.'
      - 'Production Mode - This mode measures run-time behavior for a subset of requests'
      - 'uses 2 remote includes'
      - 'can have a significant performance impact on your entire site when the third-party service stops responding'
      - 'Use with caution in production environments.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-iscache.html
    quotes:
      - 'database exceptions occur, the cache time is limited to 5 minutes'
      - 'the element affects the caching of the whole page that is being produced'
      - 'the most restrictive one wins'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dynamic-imaging-service.html
    quotes:
      - 'Transformation applies only to images hosted in B2C Commerce. An external image returns the plain URL, with no error.'
      - 'Images over 10 MB aren''t transformed and they''re served in their original configuration.'
      - 'The first request for an oversized image returns an error'
      - 'In B2C Commerce, this call to URLUtils.imageURL(String path, Object transform):'
      - 'Supported target formats are AVIF, gif, jp2, jpg, jpeg, jxr, png, and WebP.'
      - 'If you don''t specify a target format, the conversion isn''t performed.'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/maximizing-your-cache-hit-ratio.html
    quotes:
      - 'The cache lifetime for page responses in a PWA Kit project is 600 seconds (or 10 minutes) by default.'
      - 'The following example defines a request processor that filters out the parameters gclid and utm_campaign from the query string.'
      - 'edit the processRequest function defined in app/request-processor.js'
      - 'avoid filtering query strings of requests you expect to redirect'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-caching-content.html
    quotes:
      - 'To support personalization, Storefront Next doesn''t cache HTML documents.'
      - 'performance and scalability depend heavily on web-tier caching of SCAPI responses'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-images.html
    quotes:
      - 'If no context is present, it defaults to ''auto'' priority with loading="lazy".'
      - 'Set priority="high" and loading="eager" on hero and LCP-candidate images.'
order: 3
---

Find out whether the wait is for the server or for the main image. In Chrome's Network panel, look at the waiting time of the first request. If that is long, start with the cache below. If it is short, go to [the main image](#the-main-image). The four parts of the measurement are explained under [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## SFRA: is the page cached?

Go to **Merchant Tools > Analytics > Reports and Dashboards**, open the **Technical** tab[^1] and look for endpoints that miss the cache 100 percent of the time. Salesforce uses that figure to find pages where the cache setting was forgotten.[^2]

If a page should be cached but often misses, look for these:

- **Campaign links.** The cache stores a page under its full address, including everything after the `?`.[^2] An email that puts a customer ID in each link asks the server for a fresh page every time.[^3] An administrator can make the cache ignore chosen parameters under **Administration > Feature Switches**.[^2] Never list one that changes the page.
- **A setting inside an included template.** An `<iscache>` in a local include applies to the whole page, and the strictest one wins.[^4]
- **A script error.** If an `<isscript>` block or the database fails while the page is built, the page is kept for 5 minutes at most.[^4]
- **Position numbers on product tiles.** Adding the position to each tile's address stores the same tile many times.[^2]
- **Releases.** Code and data replication clear the cache unless the job says otherwise. Do not run them, or clear the cache by hand, just before a sale.[^1]

## SFRA: which controller is slow?

Salesforce publishes the median response time across its stores:[^1]

| Page | Controller | Median |
|---|---|---|
| Category and search results | `Search-Show` | 400 ms |
| Product page | `Product-Show` | 300 ms |
| Home page | `Home-Show` | 90 ms |
| One product tile | `Product-HitTile` | 10 ms |

These are server times. Salesforce expects the figure in a browser to be much higher.[^1]

If yours are well above these, open **Administration > Operations > Code Profiler**. It always runs in a light mode on production. The most detailed mode slows the servers, so use a sandbox for that.[^3]

Two causes are common on this platform:

- **Many content slots.** Each slot costs two extra requests inside the server.[^3] Remove slots that nobody fills.
- **Calls to other services while the page is built**, such as reviews or stock. When the other service hangs, your whole site can slow down.[^3] Load that content from the browser after the page appears.

## PWA Kit and Storefront Next

PWA Kit pages are cached for 10 minutes unless you change it. To stop ad parameters from splitting the cache, remove them in `processRequest` in `app/request-processor.js`. Salesforce's own example removes `gclid` and `utm_campaign`. Do not filter addresses that redirect: the parameter is lost in the redirect, and with it the ad click.[^6]

Storefront Next never caches the page itself, so that it can personalize.[^7] Speed depends on caching the API responses behind the page instead,[^7] so an uncached API call before the first content delays every visit.

## The main image

Salesforce can resize images on request through its Dynamic Imaging Service. Ask for the size in the template with `URLUtils.imageURL`, and name a `format` such as WebP, because the service does not convert by itself.[^5]

Two cases never get smaller:[^5]

- **Images on another host** keep their plain address, and no error tells you.
- **Files over 10 MB** are sent as they were uploaded, after the very first request fails with an error.

On Storefront Next, images in `<DynamicImage>` load lazily unless something marks them as important. Set `priority="high"` and `loading="eager"` on the main image.[^8]
