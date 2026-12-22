---
title: Slow loading (LCP)
summary: "Umbraco builds every page on every request until you turn on output caching. Turn it on, stop ad clicks from bypassing it, and stop serving original uploads."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/caching/website-output-caching
    quotes:
      - 'Every front-end page request on a typical Umbraco site runs the full Razor rendering pipeline.'
      - 'Output caching is disabled by default.'
      - '00:00:10 (10 seconds)'
      - 'Cached pages are automatically evicted when content changes.'
      - 'This includes pages that render @Html.AntiForgeryToken()'
      - 'Responses that include Set-Cookie headers.'
      - 'Authenticated member requests.'
      - 'its cache starts empty until requests rebuild it'
      - 'With this provider registered, /?utm_source=google serves the same cached response as /'
      - 'The Age response header on cached responses indicates how long the response has been served from cache.'
      - 'it should never be used as a band-aid to solve poor uncached performance'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-17.4.0/src/Umbraco.Web.Website/Caching/WebsiteOutputCachePolicy.cs
    quotes:
      - 'Output cache policy for Umbraco website content pages.'
  - url: https://learn.microsoft.com/en-us/aspnet/core/performance/caching/output?view=aspnetcore-10.0
    quotes:
      - 'By default, every part of the URL is included as the key to a cache entry, that is, the scheme, host, port, path, and query string.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/design/rendering-media
    quotes:
      - 'If you want the original, uncropped image, you can ignore the GetCropUrl extension method'
      - 'This resizes the image so it never exceeds the specified width value'
  - url: https://docs.sixlabors.com/articles/imagesharp.web/processingcommands.html
    quotes:
      - '/images/logo.png?format=webp'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/configuration/imagingsettings
    quotes:
      - 'For new Umbraco installations, a unique key will be automatically created and applied to the configuration.'
      - 'For projects created on Umbraco 17.2 or earlier, a unique key was not automatically created and applied.'
      - 'Modify the URL parameters or remove the HMAC signature and confirm that the request is rejected.'
      - 'The default is one year (365 days, formatted as a timespan).'
  - url: https://docs.umbraco.com/umbraco-cloud/optimize-and-maintain-your-site/optimize-performance/manage-cdn-caching
    quotes:
      - 'The webpage itself is not cached when CDN Caching is enabled.'
      - 'The default *.{region}.umbraco.io hostnames that come with the project cannot be cached'
      - 'When Cache Everything is enabled, everything including the webpage is cached in the CDN.'
      - 'they will have to wait at least two hours until they can see the changes on the website'
      - 'Standard: Enable Cache Cache TTL (see below for minimum TTL) Cache Everything'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/testing-and-debugging/miniprofiler
    quotes:
      - 'Set Umbraco:CMS:Hosting:Debug to true in appsettings.json.'
      - 'Add ?umbDebug=true to the request query string.'
      - 'Sign in to the backoffice as a user who has access to the Settings section.'
      - 'For each SQL query, the MiniProfiler shows a stack trace of the code that executed it.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/application-code/common-pitfalls
    quotes:
      - 'This is going to iterate over every single node in Umbraco, all 10,000 of them.'
      - 'None of these methods should be used within your views and can have a negative impact on the performance and stability of your application.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/templates/UmbracoProject/UmbracoProject.csproj
    quotes:
      - '<CompressionEnabled>false</CompressionEnabled>'
order: 3
---

Umbraco runs the page's template code again for every visitor, because its output cache is off by default.[^1] If the server answers slowly, start there. If it answers quickly and the page still paints late, go to the images. For the metric, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Turn on output caching

It is available from Umbraco 17.4.[^2] In `appsettings.json`:

```json
{
  "Umbraco": {
    "CMS": {
      "Website": {
        "OutputCache": {
          "Enabled": true,
          "ContentDuration": "00:05:00"
        }
      }
    }
  }
}
```

Without `ContentDuration` a page is kept for only ten seconds. A longer time is reasonable because publishing a page removes its stored copy.[^1] A list that gathers other pages by code is the exception. Unless a developer adds a rule for it, it can stay out of date until the time runs out.

Some pages are never stored:[^1]

- Anything a logged-in member requests.
- Pages that set a cookie.
- Pages with an anti-forgery token, so check any page that holds a form.

The `Age` header on a response shows that it came from the cache.[^1] By default the cache lives in the server's memory, so it is empty after every restart and deployment.[^1]

## Why ad clicks still get slow pages

The cache keeps one copy per full address, query string included.[^3] A `gclid` or `fbclid` is different on every click, so paid visits miss the cache. Test with a made-up `?gclid=test123` as well as the clean address.

Umbraco lets you name the parameters that matter and ignore the rest:[^1]

```csharp
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.Extensions.Primitives;
using Umbraco.Cms.Core.Composing;
using Umbraco.Cms.Core.DependencyInjection;
using Umbraco.Cms.Web.Website.Caching;

public class QueryKeyVaryByProvider : IWebsiteOutputCacheVaryByProvider
{
    public void ConfigureVaryBy(HttpContext context, CacheVaryByRules rules)
        => rules.QueryKeys = new StringValues(["page", "sort"]);
}

public class OutputCacheComposer : IComposer
{
    public void Compose(IUmbracoBuilder builder)
        => builder.Services.AddSingleton<IWebsiteOutputCacheVaryByProvider, QueryKeyVaryByProvider>();
}
```

The class is Umbraco's documented example. We have not run it. List every parameter your templates read, or visitors will get each other's search results.

## Stop sending original images

`mediaItem.Url()` returns the file exactly as the editor uploaded it. `GetCropUrl` returns a resized one:[^4]

```html
<img src="@photo.GetCropUrl(width: 1200, furtherOptions: "&format=webp")"
     width="1200" height="675" fetchpriority="high" alt="@photo.Name" />
```

`format=webp` is a command of the image library Umbraco uses.[^5] Do not add `loading="lazy"` to the main image. The [layout shift page](doc:umbraco/troubleshoot/layout-shift) shows how to work out the height.

**Change image addresses in code, not by hand.** Projects created after version 17.2 sign their image addresses, and an edited one is rejected.[^6] A front-end script that builds its own `?width=` addresses breaks in the same way.

The first request for each new size does the work. After that Umbraco reuses the result, for a year by default.[^6]

## Umbraco Cloud's CDN does not store pages

It caches files such as images and CSS, but not the page itself. **Cache Everything** changes that on Standard and higher plans, and then editors wait for the cache time to pass before a change shows. The CDN does nothing on the default `umbraco.io` address, so a speed test there is misleading.[^7]

## Find slow template code

Caching hides slow code but does not fix it, and Umbraco warns against using it that way.[^1] To see what a page spends its time on:

1. On a test site, set `Umbraco:CMS:Hosting:Debug` to `true`.
2. Log in to the backoffice as someone with access to **Settings**.
3. Open the page with `?umbDebug=true` on the end.

The profiler lists the database queries and the code behind each.[^8] Umbraco's documentation names two mistakes to look for:[^9]

- `DescendantsOrSelf()` from the root, often in a menu, which walks every page on the site. Use `Children()`.
- Calling services such as `IContentService` in a template. They go to the database, while `Umbraco.Content()` reads the cache.

## Check compression

New Umbraco projects switch off .NET's build-time compression.[^10] Look for a `content-encoding` header on your CSS and JavaScript. If there is none, turn compression on in IIS, the proxy or the CDN.
