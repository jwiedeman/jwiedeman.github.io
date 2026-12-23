---
title: Slow loading (LCP)
summary: "On XM and XP, start with component caching. On SitecoreAI, start with the personalization proxy and the hero image."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/configure-html-caching.html
    quotes:
      - 'The website default site set up during installation is already there.'
      - 'You must specify this setting for any site you create yourself and that you want HTML caching for.'
      - 'Sitecore clears the cache for the rendering every time you publish.'
      - 'Sitecore only clears the output cache for this rendering when the associated content changes. This is the case for all sites you configure with both the cacheHtml property and the enablePartialHtmlCacheClear property set to true.'
      - 'Do not enable HTML caching on renderings that use personalization rules.'
      - 'Sitecore caches output for each authenticated user.'
      - 'Sitecore caches output for each unique combination of query string parameters.'
      - 'open the rendering definition item in the sitecore/Layout/Renderings part of the content tree, and navigate to the options in the Caching section'
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/set-sxa-caching-options.html
    quotes:
      - 'navigate to sitecore/content/<site collection>/<site>/Settings/Site Grouping/<site>, and in the Flags section, select the Cache Html check box'
      - 'SXA lets you apply donut caching that caches only one copy of the entire page for all the users except for a small section that remains dynamic'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/recommended-initial-cache-values.html
    quotes:
      - 'HTML (configure per site) 200 MB'
      - 'Set initial cache values before performing cache tuning procedures.'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/configure-html-component-cache-values.html
    quotes:
      - 'set the htmlCacheSize attribute for each of your sites'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/tune-cache-values.html
    quotes:
      - 'If the size of the cache is consistently more than 80% of the maximum cache size, increase the size of the cache by 25%.'
      - 'Sitecore saves of copy of the cache.aspx page every ten minutes in the App_Data\diagnostics\health_monitor folder'
      - 'On a Content Delivery server, access to the administrative pages is normally not available.'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/cold-start-and-warm-up-optimization.html
    quotes:
      - 'Enable Always On for Azure App Services to prevent cold starts.'
      - 'Use warm-up modules or automated pings after app pool recycles'
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/enable-and-configure-the-asset-optimizer.html
    quotes:
      - 'navigate to /sitecore/system/Settings/Foundation/Experience Accelerator/Theming/Optimiser and for both Scripts and Styles select Concatenate and Minify'
      - 'to minify all files and concatenate them into one file'
      - 'you might have to enable the XA.Foundation.Theming.AssetsOptimizationSwitch.Enabled setting'
      - 'The Asset Optimizer is not compatible with ES6. If you use ES6, use SXA CLI for optimization.'
      - 'Add aodisable=1 to the query string to turn off asset optimization for a request.'
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/render-image-fields-using-the-responsive-image-variant.html
    quotes:
      - 'If left empty, the image is rendered in its original size.'
      - 'Right-click the variant, click Insert, and click Responsive Image.'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/sitecore-media-library-cdn-related-configuration-reference.html
    quotes:
      - 'Set the value to true, to always include a CDN URL when obtaining a media item URL.'
      - 'Set the value to the URL of the CDN endpoint.'
      - 'It also prevents a CDN from returning old revisions.'
      - 'Set the value to public to let the CDN server cache the response.'
      - 'determines the max-age in media response headers'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/troubleshooting-personalization-and-tracking-events.html
    quotes:
      - 'The personalization proxy retrieves variant information from Experience Edge, then requests a personalization decision. If a request times out, the visitor sees the default page.'
      - 'Timeout for Sitecore CDP personalization requests, in milliseconds. 400'
      - 'Timeout for Experience Edge requests that retrieve personalization information, in milliseconds. 400'
      - 'any custom skip callback returns false for the request'
      - 'Increasing a timeout gives a request more time to complete, but can increase page response time.'
  - url: https://github.com/Sitecore/xmcloud-starter-js/blob/97a710e5015fd304571372c0fff8a8b7b83d6c20/examples/basic-nextjs/src/proxy.ts
    quotes:
      - 'This function determines if the middleware should be turned off on per-request basis.'
      - 'This is an important performance consideration since Next.js Edge middleware runs on every request.'
      - 'defineProxy(preview, locale, multisite, redirects, personalize).exec(req)'
  - url: https://nextjs.org/docs/app/api-reference/components/image.md
    quotes:
      - 'Starting with Next.js 16, the `priority` property is deprecated.'
      - 'In most cases, use [`loading="eager"`](#loading) for an above-the-fold image to disable lazy loading.'
  - url: https://github.com/Sitecore/content-sdk/blob/db613b2a9550bb98715f86b238f6a0e847004265/packages/nextjs/src/components/NextImage.tsx
    quotes:
      - 'const unoptimized = otherProps.unoptimized || !context.page.mode.isNormal;'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/image-parameters-in-content-sdk-apps.html
    quotes:
      - 'priority={true}'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. Look at the [time to first byte](doc:concepts/web-performance/ttfb) first. If the server takes long to answer, the cause is in Sitecore or the front end's server code. If the answer is quick, go to the images and scripts.

## XM and XP: turn on component caching

Sitecore can store the finished HTML of each component. Caching needs two settings, and one without the other does nothing:

1. **The site.** Set `cacheHtml="true"` in its definition. The site created by the installer has it, but one you add yourself does not.[^1] In SXA, tick **Cache Html** at `sitecore/content/<site collection>/<site>/Settings/Site Grouping/<site>`, in the Flags section.[^2]
2. **The component.** Tick **Cacheable** in the **Caching** section of its item under `sitecore/Layout/Renderings`.[^1]

Then choose as few **Vary by** options as the component allows, because each one multiplies the number of stored copies. **Vary by User** keeps one per logged-in user, and **Vary by Query String** keeps one per combination of parameters,[^1] so a campaign link with tracking parameters can miss the cache every time. [Events not firing](doc:sitecore/troubleshoot/events-not-firing#xm-and-xp-every-page-sends-the-same-values) shows what happens with too few.

Do not cache a component that has personalization rules.[^1] In SXA you can cache everything around it and leave only that part dynamic.[^2]

### Caching is on and pages are still slow

- **Slow after each publish.** By default every publish empties the cache.[^1] Where editors publish all day, set **Cache Cleaning Behavior** to **Clear On Content Update** for components with a clear source, and set `enablePartialHtmlCacheClear` to true on the site.[^1]
- **Slow at random.** The cache may be too small, so entries are dropped and built again. Sitecore suggests starting at 200 MB per site,[^3] set with `htmlCacheSize`.[^4] If a cache stays above 80% of its maximum, raise it by 25%.[^5] The figures are on `/sitecore/admin/cache.aspx`. Delivery servers normally block that page but save a copy every ten minutes in `App_Data\diagnostics\health_monitor`.[^5]
- **Slow after a quiet period or a deployment.** The application is starting. Turn on **Always On** in Azure App Service, and request the main pages automatically after each restart.[^6]

## SXA: combine theme files

The Asset Optimizer minifies a theme's scripts and styles and joins them into one file.[^7] In production, open `/sitecore/system/Settings/Foundation/Experience Accelerator/Theming/Optimiser` and select **Concatenate and Minify** for both Scripts and Styles.[^7] A site or theme can override this, so check there if nothing changes.

The Asset Optimizer cannot handle ES6 JavaScript. Themes that use it must be built with the SXA CLI.[^7] If a page breaks when you turn the optimizer on, add `?aodisable=1` to the address to confirm the cause.[^7] Some versions need the setting `XA.Foundation.Theming.AssetsOptimizationSwitch.Enabled` before that works.[^7]

## XM and XP: images

In SXA, add a **Responsive Image** field to the rendering variant and fill in **Sizes**, **Widths** and **Default size**. If you leave the default size empty, the image is sent at its original size.[^8] Do not add size parameters to addresses by hand, because [such a resize may not be done](doc:sitecore/troubleshoot/common-problems#resized-images-fail-on-some-requests).

To serve media from a CDN, these settings go together:[^9]

| Setting | Value | If you skip it |
|---|---|---|
| `Media.AlwaysIncludeServerUrl` | `true` | Image addresses bypass the CDN |
| `Media.MediaLinkServerUrl` | The CDN address | Same |
| `Media.AlwaysAppendRevision` | `true` | Visitors see old images after an edit |
| `MediaResponse.Cacheability` | `public` | The CDN asks Sitecore every time |
| `MediaResponse.MaxAge` | As long as you can accept | The CDN keeps files for whatever time is already set |

## SitecoreAI: the personalization proxy

Before a page is sent, the front end can make two requests in turn: one to Experience Edge for the page's variants, and one for the decision between them. By default, each may take up to 400 milliseconds before it is abandoned and the default page is shown.[^10] In the worst case that is most of a second before the first byte.

Raising those limits makes personalization more reliable and the page slower.[^10] A better first step is to run this proxy only where it is needed. In the starter's `src/proxy.ts`, `PersonalizeProxy` has a `skip` function that decides for each request.[^11] Return `true` for sections that have no variants, since the proxy runs only when it returns `false`.[^10]

## SitecoreAI: the hero image

`NextImage` loads images lazily unless told otherwise, which is wrong for the largest image at the top. Sitecore's examples use `priority={true}`,[^14] but Next.js deprecated that in version 16. Use `loading="eager"` there instead.[^12]

Test on the published site. `NextImage` turns optimization off in editing and preview,[^13] so images there can be larger than the ones visitors get.
