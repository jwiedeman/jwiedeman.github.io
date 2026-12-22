---
title: Slow loading (LCP)
summary: Find the slow component with HST's own timing log, turn on the page cache, which is off by default, and stop sending original-size images.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/build/request-handling/hst-page-diagnostics
    quotes:
      - 'Diagnostics are disabled by default.'
      - 'set the hst:diagnosticsenabled property to true at /hst:hst/hst:hosts'
      - 'set the hst:diagnosticsthresholdmillisec property'
      - 'writes diagnostics to the standard site.log file'
      - 'set the multi-valued property hst:diagnosticsforips'
      - 'HstQuery: Time to execute a query.'
  - url: https://docs.content.bloomreach.com/about/for-architects/delivery-framework/hst-page-caching
    quotes:
      - 'Page caching is disabled by default.'
      - 'To enable caching globally for all pages and channels, set hst:cacheable=true on hst:hosts.'
      - 'A composite tree of HST components is cacheable only if every component rendered during the request is cacheable.'
      - 'Components marked as hst:async=true are excluded from this check'
      - 'If a developer sets cookies during rendering, the response will not be cached.'
      - 'When enabled, any content change flushes the entire cache.'
      - 'pageCache.timeToLiveSeconds = 3600'
      - 'It is not intended to compensate for slow pages, such as those waiting on slow remote service calls.'
  - url: https://docs.content.bloomreach.com/about/for-architects/request-handling/understand-hst-enterprise-caching
    quotes:
      - 'HST Enterprise Caching is available only with a standard or premium Bloomreach Content license.'
      - 'Stale Page Caching (available in versions 14.x, 15.7, 16.1 and later)'
      - 'The waiting visitors are immediately served the stale page'
  - url: https://docs.content.bloomreach.com/build/component-development/parallel-hstcomponent-preprocessing
    quotes:
      - 'the HST container processes these calls sequentially'
      - 'Submit tasks to the Executor in the prepareBeforeRender method.'
  - url: https://docs.content.bloomreach.com/build/component-development/asynchronous-hst-components-and-containers
    quotes:
      - 'This script issues separate Ajax requests to load the output of each asynchronous component or container.'
      - 'For requests from web crawlers or bots, asynchronous rendering is automatically disabled (since v13.4).'
  - url: https://docs.content.bloomreach.com/build/images-assets/create-a-custom-image-set
    quotes:
      - 'By default, an image set includes the original image and a small thumbnail'
      - 'If both are 0 or less, the image is copied without scaling. The default is 0 for both.'
      - 'The default is 1 (no compression).'
      - 'Supported image types include JPEG, GIF, PNG, BMP, and SVG (using pixel units).'
      - 'By default, the URL for the ''preview'' variant of a ''logo.jpg'' image is similar to /binaries/content/gallery/mysite/logo.jpg/logo.jpg/myimageset:preview.'
      - 'You can configure the HST to generate alternative URLs, such as /binaries/preview/content/gallery/mysite/logo.jpg, by setting up custom resource containers.'
      - 'You can configure custom image sets using the Gallery Manager tool'
  - url: https://docs.content.bloomreach.com/deploy/bloomreach-cloud/reference-documentation/configure-dns-and-cdn
    quotes:
      - 'If a file extension is followed by a path, Cloudflare will not cache the asset.'
      - 'Bloomreach Cloud includes Cloudflare CDN by default'
  - url: https://docs.content.bloomreach.com/frontend/standard-components/render-different-image-variants
    quotes:
      - '<@hst.imagevariant name="hippogogreengallery:mobilethumbnail"/>'
      - 'If set to true, the renderer falls back to the original variant if the specified variant does not exist. The default is false.'
  - url: https://docs.content.bloomreach.com/about/for-architects/request-handling/serving-from-a-cdn
    quotes:
      - 'The CDN host value must use the following format: //{cdnhost}'
      - 'To configure a CDN host, add the hst:cdnhost property to any hst:virtualhost node under /hst:hst/hst:hosts in the repository.'
  - url: https://docs.content.bloomreach.com/build/images-assets/hst-2-binary-content-resource-serving-binariesservlet
    quotes:
      - 'Maximum size (in bytes) for a binary object to be cached. Larger binaries are not cached. Default is 262144 bytes (256 KB).'
      - '2592000 (30 days)'
  - url: https://docs.content.bloomreach.com/build/best-practices/edge-caching-with-bloomreach-content
    quotes:
      - 'caching the full Page Model API response or fully rendered Freemarker pages at the CDN layer interferes with targeting, segmentation, and instant publication'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/essentials/plugins/gallery-manager/src/main/resources/image_set_updater.xml
    quotes:
      - 'Groovy script to update instances of image sets, reapplying the configuration from the gallery processor.'
      - 'sv:name="UpdateImageSets"'
order: 3
---

First [split the LCP time into its parts](doc:concepts/web-performance/lcp#split-the-time-into-four-parts). If the server's answer is slow, start with the timing log and the page cache. If the picture is slow, go to [images](#images-are-sent-at-original-size).

## Let HST name the slow component

HST can log how long every component, query and template took. It is off by default.[^1] Set this on `/hst:hst/hst:hosts` in the Console, and requests slower than one second appear in `site.log`:[^1]

```yaml
hst:diagnosticsenabled: true
hst:diagnosticsthresholdmillisec: 1000
```

To keep a busy site's log short, list your own address in `hst:diagnosticsforips`.[^1] In the output, look for a long `HstQuery`, which is a content search,[^1] or a component that waits for another system.

If several components call outside services, their waits add up, because HST runs them one after another. A developer can start all the calls together in `prepareBeforeRender`.[^4]

## Turn on the page cache

The page cache is also off by default. Set `hst:cacheable: true` on `/hst:hst/hst:hosts` to turn it on for all sites, then make exceptions lower down.[^2] When it seems to do nothing, check these:

- **One component spoils the page.** If any component on it has `hst:cacheable: false`, the whole page is left out. Components marked `hst:async` are the exception, so that is the way to keep one personal widget on a cached page.[^2]
- **A cookie is set while rendering.** That response is not cached either.[^2] Set it in the browser instead.
- **Editors publish often.** Unless you change the setting, every content change empties the entire cache, since HST cannot tell which pages it affects.[^2] The first visitors after each publication wait.

The third is the hardest on a busy news site. Stale page caching gives those visitors the previous copy while one request builds the new page. It needs a paid license and version 14, 15.7 or later, or 16.1 or later.[^3]

The cache helps pages that are already reasonably fast.[^2] It hides a slow component until the entry expires, after an hour by default,[^2] so fix the component too. Take care before caching whole pages at a CDN: Bloomreach says it interferes with personalization and with publishing at once.[^11]

## Keep the main picture out of asynchronous components

A component marked `hst:async` is fetched by a separate request after a script runs.[^5] That suits a slow widget further down. For the main image or heading it adds a delay to the very thing LCP measures.

Test with a normal browser. HST gives known crawlers the page without asynchronous loading,[^5] so a tool that announces itself as a bot sees a faster page than your visitors do.

## Images are sent at original size

For each upload, brXM keeps the original and a small thumbnail.[^6] Unless your developers added sizes, a template can only choose between too small and far too big.

1. Add variants for the widths your design uses, for example with the Gallery Manager tool. Set `width` and `height`; at the default of 0 the picture is not scaled.[^6]
2. Set `compression` below 1 for JPEG. The default is no compression.[^6]
3. Use the variants in templates. For pictures inside rich text, which editors choose, HST can swap the size while rendering:[^8]

```html
<@hst.html hippohtml=document.html>
  <@hst.imagevariant name="myproject:medium" fallback=true/>
</@hst.html>
```

Keep `fallback` on. It uses the original where a variant is missing,[^8] as it can be for older pictures. To create the new sizes for those too, the Gallery Manager comes with an updater script, `UpdateImageSets`.[^12]

The image processor's documented formats are JPEG, GIF, PNG, BMP and SVG.[^6] For WebP or AVIF, plan on an image service or a CDN that converts.

## Images miss the CDN

Bloomreach Cloud includes Cloudflare.[^7] According to Bloomreach, Cloudflare does not cache an address in which something follows the file extension,[^7] and the default address of a custom variant has exactly that shape: `/binaries/content/gallery/mysite/logo.jpg/logo.jpg/myimageset:preview`.[^6] So your well-sized variants can miss the CDN while originals are cached. The fix is to have developers set up "custom resource containers", which give addresses like `/binaries/preview/content/gallery/mysite/logo.jpg`.[^6]

On your own hosting, set `hst:cdnhost` on the site's `hst:virtualhost` to serve images and other files from a CDN. Write the value without a scheme, as in `//cdn.example.com`.[^9] It matters most for big files, because by default HST does not keep files above 256 KB in its own cache. Browsers are told to keep images for 30 days, unless you change that.[^10]
