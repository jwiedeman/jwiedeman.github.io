---
title: Slow loading
summary: Find which cache serves your front end, keep pages in it, and stop the image widget from delaying the main image.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-output-cache
    quotes:
      - 'By default, Sitefinity CMS stores output cache in the server memory'
      - 'When stored in the server memory output cache is cleared on application restart.'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-output-cache
    quotes:
      - 'The Renderer is set to cache everything with 60 seconds absolute expiration.'
      - 'the renderer always returns Cache-Control: no-cache. You must explicitly enable it via the CdnCacheControl setting.'
      - 'Sitefinity CMS 15.4.8634 changes how the ASP.NET Core Renderer forwards Cache-Control to a CDN.'
      - 'Set OutputCacheDuration to a longer period — for example, 86400 (24 hours).'
  - url: https://www.progress.com/documentation/sitefinity-cms/aspnet-core-renderer-cache-control-breaking-changes
    quotes:
      - 'Existing CDN deployments can stop being cached after upgrade.'
      - 'Set CdnCacheControl explicitly for every deployment that expects CDN caching.'
      - 'CDN-only deployments without an authentication key now receive no-cache.'
  - url: https://www.progress.com/documentation/sitefinity-cms/next.js-configure-cache
    quotes:
      - 'The NextJS renderer relies on the caching mechanism built by the framework.'
      - 'The Sitefinity settings for caching per page is not respected.'
      - 'SF_SDK_CACHE and SF_SDK_CACHE_REVALIDATE'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-configure-cache-profiles
    quotes:
      - 'navigate to Administration » Settings » Global settings » Cache profiles'
  - url: https://www.progress.com/documentation/sitefinity-cms/best-practices-configure-the-output-cache
    quotes:
      - 'You can extend it up to 24 hours (86400 seconds).'
      - 'Pages with such widgets are not output cached for logged in users - both backend and frontend.'
      - 'Even if the method is empty, it causes session generation.'
      - 'can cause the output cache to be invalidated'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-cache-for-pages-and-libraries
    quotes:
      - 'In the Pages grid and click the Actions » Title & Properties.'
      - 'In Caching options dropdown box, the default value for a page caching is As set for the whole site.'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-page-output-cache-invalidation-settings
    quotes:
      - 'Editing any of the dependencies causes the cached version of the page to be invalidated.'
      - 'the maximum amount of time (in seconds) Sitefinity CMS should serve the current cached version of a page in case of cache invalidation'
      - 'when you edit a page template, which is used by multiple pages, this results in invalidating the cache of all pages using that template'
      - "By default it's set to None"
      - 'Output Cache Settings » Page Output Cache Invalidation Settings.'
      - 'Light - this mode means that Sitefinity CMS will warmup the page once its cache is invalidated'
  - url: https://www.progress.com/documentation/sitefinity-cms/site-warmup
    quotes:
      - 'By default, the Warmup service module is disabled.'
      - 'Navigate to Administration » Modules&Services » Warmup.'
      - 'The Warmup service will not cache your website pages if you have a Session_Start or Session_End event handler'
  - url: https://www.progress.com/documentation/sitefinity-cms/cloud/platform-overview/performance
    quotes:
      - 'In Sitefinity Cloud, every request goes through a CDN'
      - 'Pages that have fully personalized versions for the whole page will also be excluded from the CDN cache.'
      - 'Pages that have personalization per widget will have CDN cache'
      - 'pages that have active A/B tests will not be cached on the CDN'
  - url: https://www.progress.com/documentation/sitefinity-cms/image-widget-mvc
    quotes:
      - 'Sitefinity CMS automatically generates the loading="lazy" attribute.'
      - 'You can create new widget templates for the Image widget either in the Sitefinity CMS backend, or in the file system.'
  - url: https://www.progress.com/documentation/sitefinity-cms/image-widget-core
    quotes:
      - 'Sitefinity CMS automatically generates the loading="lazy" attribute.'
  - url: https://developer.chrome.com/docs/performance/insights/lcp-discovery
    quotes:
      - 'Avoid loading=lazy for the image.'
      - 'Use fetchpriority=high on the image element'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-responsive-images
    quotes:
      - 'You configure responsive images on library level.'
      - 'you first create thumbnail profiles for the different responsive sizes, then apply them to the libraries, and, finally, configure the widgets to use them'
      - 'the user agent fallbacks to the original image that you have set in the Image widget'
      - 'In the Image size dropdown box, select Responsive.'
  - url: https://www.progress.com/documentation/sitefinity-cms/next.js-image-widget
    quotes:
      - 'Sitefinity CMS automatically generates the loading="lazy" attribute.'
order: 2
---

Test signed out. Administrators [skip the page cache](doc:sitefinity/troubleshoot/common-problems#a-change-does-not-show), so a slow page may only be slow for you. If the first load is slow and the second is fast, work on the cache. If the server answers quickly and the main image is late, go to [the image widget](#the-image-widget-delays-the-main-image).

## Check the right cache

| Front end | Page cache | Where it is set |
|---|---|---|
| MVC | In server memory by default, and emptied when the application restarts[^1] | **[[fact:sitefinity#cache_profiles_path]]**[^5] |
| ASP.NET Core renderer | Its own copy, for 60 seconds by default[^2] | `OutputCacheDuration` in the renderer's `appsettings.json`[^2] |
| Next.js renderer | Next.js's own caching. Sitefinity's page setting is ignored[^4] | Next.js code, `SF_SDK_CACHE` and `SF_SDK_CACHE_REVALIDATE`[^4] |

For MVC, Progress suggests a duration of up to 24 hours.[^6] Sitefinity clears a page when its content or template changes,[^8] so a long duration does not mean stale pages. On the ASP.NET Core renderer, set up [notifications from the CMS](doc:sitefinity/troubleshoot/common-problems#a-change-does-not-show) before you raise the 60 seconds.

**CDN stopped caching after an update?** From 15.4.8634, the ASP.NET Core renderer tells CDNs not to cache unless `CdnCacheControl` is set.[^2] Older setups that worked without it stop being cached after the upgrade. `OutputCacheAuthKey` must be set as well.[^3]

## What keeps pages out of the cache

- **A page setting.** In the page's **Title & Properties**, under **Advanced options**, **Caching options** should be **As set for the whole site**, not **No Caching**.[^7]
- **A widget with restricted viewing.** The page is then not cached for anyone signed in.[^6] Restrict the whole page instead.
- **`Session_Start` in `Global.asax`.** Even an empty one starts a session for each visitor, which can disrupt the cache and CDNs. Remove it if unused.[^6]
- **Whole-page personalization and A/B tests** on Sitefinity Cloud. Those pages skip the CDN.[^10] Personalizing single widgets keeps the page cached, but [causes layout shift](doc:sitefinity/troubleshoot/layout-shift).

## Slow after publishing or restarting

Editing a page template clears every page that uses it, so the next visitor to each one waits.[^8] Avoid template edits at busy times, and turn on two settings that are off by default:

- **After a change:** at **Administration → Settings → Advanced → System → Output Cache Settings → Page Output Cache Invalidation Settings**, set **Warmup** to **Light**. Visitors get the old copy while the new one is built. **Expiration Max Delay** limits for how long.[^8]
- **After a restart:** install the **Warmup** module at **Administration → Modules & Services**. It requests your pages before visitors do. It does not work if `Global.asax` has a `Session_Start` or `Session_End` handler.[^9]

## The image widget delays the main image

Sitefinity's Image widget adds `loading="lazy"` to every image, on MVC,[^11] ASP.NET Core[^12] and Next.js.[^15] That helps below the fold and hurts at the top: Google says to avoid lazy loading for the [LCP](doc:concepts/web-performance/lcp) image and to give it `fetchpriority="high"`.[^13]

The widget's documentation describes no switch for this. Have a developer add a second template for hero images, without `loading="lazy"`. On MVC you can do this in the back end or in the project files.[^11]

## Images are too large

Choosing **Responsive** in the Image widget is not enough. It offers the browser only the thumbnail sizes that exist, and otherwise falls back to the original upload.[^14]

1. Create thumbnail profiles for the sizes you need.
2. Apply them to the image library.
3. In the widget, set **Image size** to **Responsive**.
