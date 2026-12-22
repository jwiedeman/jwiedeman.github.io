---
title: Slow loading (LCP)
summary: "Keep pages rendered on the server and stored in a CDN, then tell the storefront which image matters most. Newer releases load every other image late."
status: proven
checked: 2026-12-22
sources:
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=077522217fef47589c5eaaf5d162cd3b.html
    quotes:
      - "you can enable default lazy loading for all images in"
      - "the browser first downloads nearly-empty HTML"
      - "This behavior ensures that the LCP image is loaded as soon as"
      - "to avoid the need to preconnect altogether"
      - "delay. This makes the lazy loading of such images ineffective."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=c48860c28fbf443d906c682a2aed23b2.html
    quotes:
      - "If the engine falls back to CSR because the SSR render takes too long"
      - "to ensure it is not cached by the caching layer"
      - "values of the SSR optimization engine to see if this solves the issue"
      - "This reduces the server load and reduces CSR fallbacks to the least amount possible."
      - "concurrency increases (more renders being done at the same time) the slower the"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/setup/ssr/optimized-engine/ssr-optimization-options.ts
    quotes:
      - "concurrency: 10,"
      - "timeout: 3_000,"
      - "This default option disables server-side rendering (SSR) on pages such as 'checkout' and 'my-account'."
      - "cache: false,"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=5654f59df9ee464888baaf8ebdf20964.html
    quotes:
      - "time-intensive aspect of server-side rendering"
      - "to continue serving the existing cache"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=ef4bd8f9daf5479d82312ca96107f0e5.html
    quotes:
      - "allow you to configure a static list of CMS component IDs"
      - "In this case, you don't need to configure"
      - "ProductImagesComponent__cxLCP__"
      - "Otherwise, all those images will be loaded eagerly with high priority, which is not recommended."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812502&buildNo=2105&file_path=8ab47651d4e2446f9d0950866cd983ec.html
    quotes:
      - "lazyLoadImagesByDefault"
      - "createMediaPreconnectLink"
      - "Activated by Default (configurable)"
      - "<p>2211.43</p>"
      - "<p>221121.7</p>"
      - "<p>221121.17</p>"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=baaf419226424c22b8dbf5c113a7d93d.html
    quotes:
      - "contain a lot of data that you might not need"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=a395608c40d94431ba245594f031d8a6.html
    quotes:
      - "This results in SSR being completely skipped."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=22036ca169a74f0bb3b5f379190ce484.html
    quotes:
      - "For non-production loads, the integrated caching solution can help"
      - "recommends that you use a Content Delivery Network (CDN)"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=3311d06114594ae8a23ad725ef9f79d0.html
    quotes:
      - "might accidentally enable the"
      - "avoid running any cronjobs on the storefront nodes"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=37dcb0cbcfe64e9a85dfd1cffae52252.html
    quotes:
      - "No separate CDN on boarding is"
order: 3
---

Without server-side rendering a visitor first gets an almost empty page. The browser has to run the storefront's JavaScript, ask the backend for content and build the page before it even knows which image to load.[^1] So check rendering first, and images second. The [general page on LCP](doc:concepts/web-performance/lcp) explains how to split the time into parts.

## Keep pages rendered on the server

[Test with `curl`](doc:sap-commerce-cloud/troubleshoot/common-problems#pages-arrive-empty-and-fill-in-late) whether the HTML has content. Even when rendering is set up, the server gives up on a page and sends the empty version in two cases:[^2]

- the page takes longer than three seconds, or
- too many pages are being rendered at once. The current default is ten.[^3]

The empty version is marked `no-store`, so a CDN does not keep it.[^2] The slow visit is therefore rare and hard to reproduce, and worst when traffic is high. Search the server log for `SSR rendering exceeded timeout`.

SAP suggests a longer timeout as a first test. If pages then arrive complete, they were only slow, and visitors now wait longer for them. Raising the number of pages rendered at once usually makes each one slower.[^2] The lasting fix is less work:

1. **Store finished pages in a CDN.** Most requests then never reach the rendering server.[^2] Let the CDN go on serving the old copy while it fetches a new one.[^4] The server's own page cache is off by default.[^3]
2. **Cache the backend's answers.** SAP names the API calls as the slowest part of rendering a page.[^4]
3. **Ask for less.** API calls with `fields=FULL` contain a lot of data you may not need.[^7]

Checkout and account pages are never rendered on the server by default.[^3] Do not judge the setup by them.

### Where the CDN comes from

The Frontend Hosting Portal has one built in.[^11] On the older hosting, Cloud Portal's web caching is meant for test environments and stores only static files. For production SAP tells you to use your own CDN.[^9]

## Name the most important image

Tell the storefront which content component holds the main image on each type of page:

```typescript
provideConfig({
  lcpCmsComponents: {
    ids: ['HomepageSplashBannerComponent', 'ProductImagesComponent'],
  },
}),
```

The IDs are examples; take yours from the CMS. You can also add `__cxLCP__` to a component's ID in the CMS, which needs no code. The storefront then loads that image with high priority. This works for the standard banner, product carousel and product image components. In your own component, mark one image only.[^5]

**This matters more after an upgrade.** `lazyLoadImagesByDefault` makes every image load late unless it is marked as important.[^1] It arrived in 2211.43, is on by default from 221121.7 and permanent from 221121.17.[^6] A main banner that nobody marked is then delayed. If LCP got worse with an upgrade and nothing else changed, look here first.

## Serve images from the shop's own domain

A separate media domain costs an extra connection before the first image can load. SAP's advice is to serve images from the same domain as the storefront.[^1] If you cannot, `createMediaPreconnectLink` opens the connection early. It has the same release schedule as the setting above.[^6]

## Less obvious causes

- **An old service worker.** With the storefront's offline mode (PWA) on, returning visitors get a stored `index.html` and server rendering is skipped for them completely.[^8] Test with a browser that has visited before, not only with a clean one.
- **Background jobs on storefront servers.** Scheduled jobs should not run on Accelerator storefront nodes, but shared properties can switch them on by accident. Set `task.engine.loadonstartup` to `false` in the storefront service's properties and restart.[^10]
- **Moving content.** Late-loading images work only if the layout is stable. If images start with no height, the browser treats them all as visible and loads them at once.[^1] Fix [layout shift](doc:sap-commerce-cloud/troubleshoot/layout-shift) first.
