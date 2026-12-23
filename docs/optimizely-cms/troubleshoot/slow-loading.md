---
title: Slow loading (LCP)
summary: "Usual Optimizely CMS causes: images sent at the size they were uploaded, hero images set as CSS backgrounds or lazy, and HTML that is built again for every visitor."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-12/docs/rendering-properties-with-tag-helpers
    quotes:
      - '<img epi-property="ContentReference" /> Output in view mode: when the target content is an image <img src="/globalassets/image.jpg" />'
  - url: https://docs.optimizely.com/dxp/docs/image-resizing-using-cdn
    quotes:
      - 'image resizing feature for CMS 12 lets you optimize and transform images on the fly'
      - 'https://<DOMAIN>/cdn-cgi/image/<OPTIONS>/<SOURCE-IMAGE/>'
      - 'The automatic option serves the WebP or AVIF format to browsers that support it.'
      - 'If this option is not specified, a standard format like JPEG or PNG is used.'
      - 'Image resizing from any origin (external hostnames) is off by default'
      - 'you should use images under 10MB'
      - 'Image resizing with the CDN only works when routing through the CDN and not locally, and not while in the CMS admin UI.'
      - 'SetAttribute(output, "loading", "lazy"); SetAttribute(output, "decoding", "auto"); SetAttribute(output, "fetchpriority", "auto");'
      - 'options += $ "width={width}";'
      - 'SetAttribute(output, "alt", imageFile.AlternativeText);'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Views/Shared/Blocks/JumbotronBlock.cshtml
    quotes:
      - '<div style="background-image:url(''@Url.ContentUrl(Model.Image)'')">'
  - url: https://docs.optimizely.com/cms-13/docs/explore-caching-methods-in-optimizely-cms-13
    quotes:
      - 'CMS automatically caches objects requested from the API, such as content instances.'
      - 'CMS has no built-in output caching of HTML responses.'
      - 'Response caching can prevent content from updating instantly after publishing from CMS and cause differences among web instances of a load-balanced environment.'
      - 'Do not use response caching if you have Html.RenderEPiServerQuickNavigatorAsync() in a Razor view.'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Views/Shared/Layouts/_Root.cshtml
    quotes:
      - '@await Html.RenderEPiServerQuickNavigatorAsync()'
  - url: https://docs.optimizely.com/dxp/docs/configure-cache-headers
    quotes:
      - 'Optimizely does not manage cache rules in Cloudflare CDN on your behalf.'
      - 'You must set the cache-control to public (not private where only the browser is allowed to cache the content).'
      - 'Response.GetTypedHeaders().CacheControl.Public = true;'
      - 'Response.GetTypedHeaders().CacheControl.MaxAge = TimeSpan.FromHours(1);'
      - 'Normally, you should not cache dynamic content, but it may be useful in some cases. Only cache if you do not have personalized content.'
      - 'Do not set cache to public on page requests if the page has private information, such as a cart page in ecommerce.'
      - 'The default cache layer setting in DXP for query strings is Standard, meaning a different resource is delivered each time the query string changes.'
      - 'Optimizely does not have caching enabled for the default hostnames of integration environments or deployment slots'
  - url: https://support.optimizely.com/hc/en-us/articles/360002915411-The-required-anti-forgery-cookie-RequestVerificationToken-is-not-present
    quotes:
      - 'If the [ContentOutputCache] attributes are set for pages that render forms, removing those allows the cookie to regenerate on page load and resolves the issue.'
  - url: https://docs.optimizely.com/dxp/docs/warming-up-sites
    quotes:
      - 'Parsing the resulting HTML output to find relative links on the site''s start page.'
      - '"FollowLinkLevel": 1,'
      - '"AdditionalPaths": ['
      - 'Warm-up also runs on each instance that auto-scaling adds'
  - url: https://docs.optimizely.com/dxp/docs/performance-considerations
    quotes:
      - 'a large number (200+) of content types significantly affects the startup time'
      - 'a node that gets a full share of traffic without being warmed up first will cause response-time spikes'
  - url: https://docs.optimizely.com/cms-12/docs/configuring-optimizely-forms
    quotes:
      - 'If your website already has jQuery 1.7.2+, you can save some payload and network transmission for your visitors by telling Optimizely Forms not to inject its jQuery instance.'
      - '"InjectFormOwnJQuery": true,'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what Optimizely CMS adds, for CMS 12 and 13 sites that draw their own pages. On a headless site, look at the front end's framework instead.

First load the same page twice and compare how long the HTML itself takes. If it is slow both times, start with [the page cache](#pages-are-built-again-for-every-visitor). If only the first is slow, see [warm-up](#the-first-visit-after-a-deployment-is-slow). If the HTML is quick, the image is the likely problem.

## Images go out at the size they were uploaded

The CMS prints the address of the original file. The standard way to show an image property produces `<img src="/globalassets/image.jpg" />`, with no smaller sizes for phones.[^1] An editor who uploads a photo straight from a camera sends that file to every visitor.

If the site runs on DXP, Optimizely's hosting, the CDN can resize images through the address. Optimizely describes this for CMS 12:[^2]

```html
<img src="/cdn-cgi/image/width=800,format=auto/globalassets/hero.jpg" alt="" />
```

- `format=auto` serves WebP or AVIF to browsers that accept them. Leave it out and visitors get JPEG or PNG.
- It works only through the CDN. On a developer's machine and inside the CMS images are not resized, so the template has to print the plain one there.
- Images from other domains are off by default. Support can switch them on.
- Optimizely advises keeping originals under 10 MB.

The same Optimizely page has a ready-made tag helper that writes a full `srcset`.[^2] As printed it does not build in Alloy: it expects an `AlternativeText` property on the image type and two attribute classes, `ImageSize` and `ImageSizes`, that the page does not show. It also asks the CDN only for a width, so add `format=auto` or visitors get JPEG or PNG. The next section covers another flaw. Hosting elsewhere? You need an image library or CDN of your own.

## The hero image starts late

Two pieces of Optimizely's own sample code cause this when they are copied into a real site:

- **The tag helper for resized images marks every image as lazy** and gives none of them priority.[^2] That is right further down the page and wrong for the hero. Add a parameter so that the hero gets `loading="eager"` and `fetchpriority="high"`.
- **Alloy's Jumbotron block sets its picture as a CSS background** on a `div`.[^3] The browser's [preload scanner](doc:concepts/web-performance/resource-hints#what-hides-a-file-from-the-preload-scanner) does not find background images, and they cannot have a `srcset`. Rebuild the block with a real `<img>` behind the text.

## Pages are built again for every visitor

The CMS keeps content in memory, so it does not go to the database for each page. It does **not** store the finished HTML.[^4] Unless your team added caching, the server draws every page for every visit.

On DXP the CDN can hold the HTML, but only if your application says so. Optimizely does not set cache rules for you.[^6] In a page controller:

```csharp
Response.GetTypedHeaders().CacheControl = new Microsoft.Net.Http.Headers.CacheControlHeaderValue
{
    Public = true,
    MaxAge = TimeSpan.FromMinutes(5)
};
```

This is a version of Optimizely's own example. We have not run it on a live site. Optimizely itself is careful here: it says that HTML should normally not be cached, and never when it is personalized.[^6] Before you turn it on, leave out:

- Pages that use audiences (visitor groups), or that show a cart, a name or an account.[^6]
- Pages with an Optimizely form. A cached copy can hold an old security token, and submissions fail. Optimizely's support site describes this for older versions and tells you to remove the cache.[^7]
- Layouts that print the Quick Navigator, the small menu for logged-in editors. Optimizely says not to use ASP.NET's response caching with it,[^4] and Alloy's layout calls it on every page.[^5] Remove it first, or make sure an editor's copy of the page is never marked public.

A short lifetime is the safe choice, since a published change does not reach visitors until the copy expires or someone [purges it](doc:optimizely-cms/troubleshoot/common-problems#visitors-see-an-old-version).

**Campaign links skip the cache.** By default the CDN treats each different query string as a different page.[^6] Every click with its own `gclid` gets a page built from scratch, so the visitors you pay for wait longest. Measure with a campaign address, not only the clean one.

**Test on the right address.** The default hostnames of integration environments and deployment slots are never cached.[^6] A slow result there says little about production.

## The first visit after a deployment is slow

A new server has empty memory. DXP warms it up by opening the start page and following the links it finds there, one level deep in the documented example. This also happens when the site scales up.[^8] Pages that the start page does not link to, such as campaign pages, stay cold. Add them under `AdditionalPaths` in `WarmupOptions`.[^8]

Startup itself gets slower as the project grows. Optimizely names 200 content types as the point where it becomes significant.[^9]

## Scripts the CMS adds

Optimizely Forms brings its own copy of jQuery by default. If your site already loads jQuery 1.7.2 or later, set `InjectFormOwnJQuery` to `false`[^10] and test every form afterwards. Your own scripts belong in the `Footer` area or need `async`: see [add scripts and tags](doc:optimizely-cms/setup/add-scripts).
