---
title: Slow loading (LCP)
summary: Image URLs from Kontent.ai point at the original upload, so add a size and format. Then cut slow API calls out of the page request.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/apis/image-transformation-api
    quotes:
      - "By adding parameters to your image URLs, you can enhance, resize, and crop images, compress them, or change their format"
      - "This overrides the format parameter in browsers that support WebP."
      - "Converting GIF to other formats works but if your GIF is animated, you'll lose the animation."
      - "GIF images aren't converted to WebP even when requested."
      - "The source image resolution must be 12,000 × 12,000 px or less."
      - "File size must be less than 50 MB."
      - "when using an invalid combination of parameters for the image, the Delivery API returns the original image without applying any changes"
      - "Image transformation API requires the source images to be in one of the following formats: JPEG PNG GIF WebP"
      - "the absolute URL for the image can be found in the url property of the images object and in the formatted text of the value property"
      - "Because the Delivery API caches the results of image transformations"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/how-the-api-caches-your-content
    quotes:
      - "Your first request to the Delivery API is uncached."
      - "If you repeat the same request, you get a cached response from the CDN."
      - "If the content changes, the cached response is removed from the cache."
      - "these responses would have also been removed from the cache"
  - url: https://kontent.ai/learn/develop/optimize/optimize-performance/follow-best-practices
    quotes:
      - "When content in the CDN becomes stale, the CDN provides the stale cached content until it is replaced with updated content in the background."
      - "The higher the depth, the higher the response times."
      - "using this parameter may result in slower responses because the API needs to count the items per request"
      - "specify the elements using the elements filter. This applies to linked items as well."
      - "use the enumerate content items endpoint"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/api-limitations
    quotes:
      - "the Delivery API limits the maximum number of items returned within a response to 2000 items"
      - "If the X-Request-Charge value of your requests exceeds 1000, we recommend applying more specific filters"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-items
    quotes:
      - "By default, all elements are retrieved."
      - "The filter doesn't apply to content components."
      - ".itemsFeed()"
      - "The modular_content object property will contain only components used in rich text elements in the API response."
  - url: https://kontent.ai/learn/docs/webhooks
    quotes:
      - "The header tells the API to wait while fetching content if the requested content has changed since the last request."
  - url: https://kontent.ai/learn/docs/apis/delivery-api/linked-content-and-components
    quotes:
      - "By default, the API returns only one level of linked items."
      - "To exclude all linked items, set the depth query parameter to 0."
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric and how to find which part is slow. Two causes belong to Kontent.ai: full-size images, and API calls made while the visitor waits.

## Ask for a smaller image

The `url` of an image is the file the editor uploaded. Kontent.ai resizes it only if you add parameters:[^1]

```html
<img
  src="https://assets-us-01.kc-usercontent.com/ENV/ASSET/hero.jpg?w=1200&auto=format"
  srcset="https://assets-us-01.kc-usercontent.com/ENV/ASSET/hero.jpg?w=600&auto=format 600w,
          https://assets-us-01.kc-usercontent.com/ENV/ASSET/hero.jpg?w=1200&auto=format 1200w"
  sizes="100vw" width="4000" height="2525" alt="" fetchpriority="high">
```

`auto=format` sends WebP to browsers that support it, and overrides `fm` there.

The parameters do not always work:[^1]

- Files of 50 MB or more, or larger than 12,000 × 12,000 pixels, cannot be transformed.
- Formats other than JPEG, PNG, GIF and WebP cannot either.
- A GIF is never converted to WebP. Other formats work, but an animated GIF loses its animation.
- With an invalid combination of parameters you get the original, not an error. Look at the size in the Network tab rather than trusting the URL.

**Rich text is the usual gap.** The image address is already inside the HTML string,[^1] so the helper you use elsewhere never touches it. Rewrite those `src` values too, in the same place where you [add width and height](doc:kontent-ai/troubleshoot/layout-shift#images-in-rich-text-have-no-size).

## Keep API calls out of the page request

The first request for something goes to the API itself. Repeats come from the CDN until the content changes. A change to an item affects every cached response that contained it, also as a linked item.[^2] An author or menu item that is linked from every page therefore invalidates much of the cache each time it is edited.

Kontent.ai describes the next request in two ways. One page says the cached response is removed,[^2] which would make that visitor wait. Another says the CDN serves the old copy while it fetches the new one,[^3] so the visitor sees old content instead. Plan for both.

Build pages ahead of time, or cache the finished HTML in your framework and renew it from a [webhook](doc:kontent-ai#webhooks). Then no visitor waits for the API.

Do not send `X-KC-Wait-For-Loading-New-Content` on ordinary page requests. It makes the API wait for fresh content.[^6] It belongs in the code that rebuilds a page after a webhook.

## Make each response smaller

By default the API returns all elements,[^5] and one level of linked items.[^7] For a list of articles that usually means every full body text. Three settings help:

1. **Name the elements you need** with `elements`. The filter applies to linked items too, so include the elements you need from them.[^3] It does not trim components inside rich text.[^5]
2. **Lower `depth`.** Set it to 0 where you show no linked items.[^7] Each extra level slows the response.[^3]
3. **Drop `includeTotalCount`** unless the page shows a total. Counting takes extra time.[^3]

The `X-Request-Charge` response header shows how heavy a request is. Kontent.ai advises tighter filters above 1,000, and a response holds at most 2,000 items, linked ones included.[^4]

For a full static build, use the enumerate endpoint (`itemsFeed` in the JavaScript SDK), which is meant for fetching most of a project.[^3] It returns components but not linked items, so your build has to join those itself.[^5]
