---
title: Slow loading (LCP)
summary: "Find uncached content queries first. Then turn on output caching, which is off for widgets by default, and serve image variants instead of originals."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.kentico.com/guides/configuration/saas/saas-performance-troubleshooting
    quotes:
      - "most of these problems come from the project's custom code, not from the platform"
      - 'Yes, for 10 minutes with automatically generated cache dependencies.'
      - 'No. Every call queries the database.'
      - 'No. Every query goes to the database.'
      - 'A cache key that contains a raw search phrase, a full query string, or a visitor ID creates a new entry for almost every request.'
      - 'The cache has no size limit'
      - "Xperience by Kentico doesn't include a built-in SQL query debugger"
      - 'High DTU utilization points to database load'
      - 'Open Monitoring → Project metrics in Xperience Portal'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/caching/output-caching
    quotes:
      - 'This value is combined with the AllowCache property of contained widgets to determine whether caching should be enabled. false by default.'
      - 'the system automatically disables output caching of pages containing a Form widget'
      - 'Set the AllowCache property of the RegisterWidget attribute to true'
      - 'the system stores separate output cache versions of widgets for every widget personalization variant'
      - 'The attribute allows you to specify which request variables affect the contents of the cache.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/saas-configuration
    quotes:
      - 'The HTML output of pages is not cached.'
      - 'are cached. By default, the cache time-to-live (TTL)'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/content-types
    quotes:
      - 'the binary file for each variant is generated only when the variant is accessed for the first time'
      - 'automatically convert all newly created images to a single image format'
      - 'select Enable automatic image format conversion'
      - 'images can be scaled up if the specified dimensions exceed the original image dimensions'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/reference-tag-helpers
    quotes:
      - 'there is no attribute Tag Helper in the Xperience API that supports rendering of srcset inside of the'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Snippets/VwoABTestingCodeSnippetFactory.cs
    quotes:
      - "hide_element='body'"
      - 'settings_tolerance=2000'
      - "hide_element_style = 'opacity:0 !important"
  - url: https://docs.kentico.com/13/developing-websites/troubleshooting-websites/debugging
    quotes:
      - 'debugging requires the system to perform extra operations and reduces website performance'
      - 'shows which SQL queries the system executes when processing requests'
      - 'Settings -> System -> Debug'
      - 'select SQL queries in the debugging interface'
  - url: https://docs.kentico.com/13/developing-websites/retrieving-content/displaying-content-from-media-libraries
    quotes:
      - 'Image resizing via the SizeConstraint parameter is not supported for the SVG and WebP image formats.'
      - 'Resized images are not rendered by default on Linux deployments of ASP.NET Core live site projects.'
      - 'install the Kentico.Xperience.ImageProcessing.KX13'
      - 'developers need to apply hotfix 13.0.107'
  - url: https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core/caching-page-output-in-asp-net-core-applications
    quotes:
      - 'apply hotfix 13.0.18'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. On Kentico, start with the server's part of it, the time to the first byte. Kentico says most speed problems it sees in hosted projects come from the project's own code, not the platform.[^1]

## Find uncached queries

The ways to load content differ in whether they remember the result:[^1]

| API | Cached by default |
|---|---|
| `IContentRetriever` | Yes, for 10 minutes |
| `IContentQueryExecutor` | No, every call queries the database |
| `IInfoProvider<T>.Get()` | No, every query goes to the database |

Wrap the last two in `IProgressiveCache` with a cache dependency, above all in menus, footers and anything else on every page. Do not put search phrases or visitor IDs in a cache key. Each value makes a new entry, and the cache has no size limit.[^1]

There is no built-in query debugger, so count the queries with a profiler on a local copy. On Kentico's hosting, look at **Monitoring → Project metrics** in Xperience Portal. High DTU use points to load on the database.[^1]

## Turn on output caching

A Page Builder widget is cached only if it is allowed in two places, and both are off until a developer sets them:[^2]

```csharp
using Kentico.PageBuilder.Web.Mvc;

[assembly: RegisterWidget("CompanyName.CustomWidget", typeof(CustomWidgetViewComponent),
    "Custom widget", AllowCache = true)]
```

```cshtml
@using Kentico.PageBuilder.Web.Mvc
@using Kentico.Web.Mvc
@{
    var options = new EditableAreaOptions
    {
        AllowWidgetOutputCache = true,
        WidgetOutputCacheExpiresAfter = TimeSpan.FromMinutes(10)
    };
}
@await Html.Kentico().EditableAreaAsync("main", options)
```

Both samples are adapted from Kentico's documentation, and we have not run them. Widgets personalized with Kentico's own feature are safe to cache, because each variant gets its own copy. A widget whose code reads the user, a cookie or the query string is not, until a developer adds the `CacheVaryBy` attribute.[^2] A page with a Form widget is not output-cached at all.[^2] If a busy landing page is slow, move its form to a second page and compare.

## Do not count on the CDN for pages

Unless you bring your own CDN, Kentico's hosting puts Cloudflare in front of the site. It caches images, CSS and scripts, but not the HTML.[^3] Every page view still reaches your application, so a slow page is slow for everyone until the code is fixed.

## Serve a smaller main image

- **Use a variant, not the original.** Define variants under **Content types**, and choose one in the view with `kxp-img-variant`. A scaled variant that is larger than the original is blown up, which makes the file bigger for nothing.[^4]
- **Convert formats on upload.** On the content type's **Content item asset** field, select **Enable automatic image format conversion**. It applies to new images only,[^4] so older ones stay as they are.
- **Write `srcset` yourself.** Kentico's helper does not print it on an `img` tag.[^5] Without it, phones get the desktop file.
- **Open new pages once after publishing.** A variant's file is made the first time someone asks for it,[^4] so the first visitor waits for it.

## Check the A/B testing tag

The VWO type in [Kentico's tag package](doc:kentico/setup/add-scripts) makes the whole page body transparent while VWO loads its settings, for up to 2,000 milliseconds by default.[^6] If you are not running a test, turn that tag off.

## Xperience 13

- Turn off everything in **Settings → System → Debug** on production. Debugging slows the site down. On a test copy, **SQL queries** in the **Debug** application shows what each request loads.[^7]
- Images in WebP format are never resized, so upload them at the size you need. On Linux, resized images need hotfix 13.0.107 or newer and the package `Kentico.Xperience.ImageProcessing.KX13`.[^8]
- Kentico's instructions for output caching on ASP.NET Core require hotfix 13.0.18 or newer.[^9]
