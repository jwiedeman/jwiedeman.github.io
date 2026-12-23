---
title: Slow loading
summary: Check first whether HubSpot can prerender the page. Personalization in HubL often prevents it. Then look at the hero image, jQuery and added scripts.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/prerendering
    quotes:
      - "Copies of these pre-built pages are stored in HubSpot's CDN around the world"
      - "load the page with a ?hsDebugOnly=true query parameter"
      - "along with specific files and template line numbers"
      - "This header will only be present if the page is prerendered"
      - "contain partial before the time the page was partially prerendered"
      - "The following HubL variables, HubL functions, and content features will prevent a page from being prerendered."
      - "request.query_dict"
      - "request.cookies"
      - "personalization_token()"
      - "request_contact"
      - "Pages that use adaptive tests"
      - "Pages that include smart content are supported via partial prerendering."
      - "Pages that use partial prerendering can't be cached at the CDN or the browser."
      - "partially prerendered pages are faster to deliver than pages that can't be partially prerendered"
      - "removing the HubL features that make pages non-prerenderable will have a much greater positive effect on your overall page performance"
      - "When possible, handle dynamic content rendering client-side using JavaScript."
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/troubleshooting
    quotes:
      - "A breakdown of rendering request timing, which can be helpful for knowing which page components take longer to render."
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/overview
    quotes:
      - "HubSpot automatically serves images in a WebP format for browsers that support it when the WebP format is a smaller file size than the original image."
      - "will still show as a .jpg in the URL but will be served as a WebP"
      - "automatically resized by appending height and/or width query parameters to the src URL for any images that have a height or width attribute"
      - "If a page is requested before an image is resized, the non-resized image will be served for that request."
      - "HubSpot does not minify JavaScript or CSS files that are uploaded to the file manager or referenced via external links."
      - "HubSpot automatically minifies JavaScript and CSS included in the design manager"
      - "All images except for GIF files are recompressed to be visually lossless."
      - "compressed using brotli before they are served to browsers"
      - "The function can also be useful when an image's size is not dictated by height and width attributes within the HTML, such as a background image."
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/speed
    quotes:
      - "For large hero images - you can preload them by using"
      - "within a require_head tag. Use this technique sparingly"
      - "When HubSpot's CMS first came out jQuery was loaded in the <head> by default."
      - "they may have been built reliant on jQuery or based on jQuery loading in the header"
      - "Limit the number of tracking scripts you use."
      - "HubSpot intelligently loads module.css only when a module is used on a page"
      - "This can result in several smaller CSS files, which could get flagged by Google Page Speed Insights."
      - "When using require_js, use async or defer attributes to improve page performance."
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/website-settings
    quotes:
      - "You can also opt to load jQuery from your footer via this setting. Appending ?hsMoveJQueryToFooter=True to your page URL will allow you to test this change"
      - "The option to disable jQuery is also located within Pages Settings."
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/lazy-loading
    quotes:
      - "Lazy loading options are available for the image and logo fields in custom modules"
      - "also available in the default image module"
order: 3
---

HubSpot runs the servers, the CDN, compression and minification for you, so none of those are things to buy or set up.[^3] What you control is whether a page can be served from storage, and what you put on it.

## Check that the page is prerendered

HubSpot builds pages ahead of time and keeps copies in its CDN around the world. A page that cannot be prerendered has to be put together for each visit.[^1] That shows up as a slow first response ([TTFB](doc:concepts/web-performance/ttfb)), and no image work will repair it.

1. Add `?hsDebugOnly=true` to the page address. HubSpot says whether the page can be prerendered. If not, it names the files and template lines that prevent it.[^1]
2. Load the page normally and look for the `X-HS-Prerendered` response header in the Network panel. It is there only on prerendered pages, and contains the word `partial` if only part of the page was.[^1]
3. To see which parts take the time, use `?hsDebug=true`, which adds a rendering breakdown at the bottom of the source.[^2]

| On the page | Effect |
|---|---|
| `personalization_token()` | Prevents prerendering |
| `contact`, `request_contact`, `request.cookies`, `request.query_dict` and other per-visitor variables | Prevent full prerendering. Some can be handled in part |
| Adaptive tests | Prevent prerendering |
| Smart content | Partial prerendering |

These are examples from a longer list in HubSpot's documentation.[^1] Partial prerendering means that HubSpot stores the page and fills in the changing parts on each request. It helps, but such a page cannot be cached by the CDN or the browser. HubSpot says that removing the cause does much more for speed.[^1]

One such variable in a header or footer that every page shares slows the whole site, so check those first. If you need a URL parameter or a cookie, read it with JavaScript in the browser.[^1]

## Images

HubSpot recompresses uploads and serves WebP when that is smaller. The address still ends in `.jpg`, so check the type in the Network panel before you conclude that it is not working. It also resizes images, but only those with a `width` or `height` attribute.[^3] The usual gaps are:

- **Background images** have no such attributes. A developer has to pass them through `resize_image_url()`.[^3]
- **GIFs** are not recompressed.[^3]
- **The first visit** after a change may get the full-size file, because resizing has not finished.[^3] Load the page twice before you measure.
- **A lazy hero.** The default image module has a lazy loading option.[^6] Leave it off for the main image at the top, which is often the [LCP](doc:concepts/web-performance/lcp) element. If that image is found late, a developer can preload it with `require_head`, but only that one.[^4]

## jQuery and other scripts

Sites from HubSpot's early years loaded jQuery in the head by default.[^4] In **Settings > Content > Pages** you can move it to the footer or turn it off. Test first by adding `?hsMoveJQueryToFooter=True` to a page address,[^5] because older themes may depend on jQuery being in the header.[^4]

HubSpot minifies files in the design manager, but not files uploaded to the file manager or loaded from elsewhere.[^3] Minify those before you upload them. In modules, load scripts with `require_js` and `defer` or `async`.[^4]

Then count the tracking scripts, which HubSpot also advises limiting.[^4] Look in every place that can hold them: Site Header HTML, the blog header, the page's own settings, the Integrations tab and the tag manager.

## A warning you can weigh lightly

PageSpeed Insights may complain about many small CSS files. HubSpot loads each module's CSS separately, and only on pages that use the module. Later pages reuse the files already downloaded.[^4] Merging them can improve the score for one page and make the rest of the visit slower.
