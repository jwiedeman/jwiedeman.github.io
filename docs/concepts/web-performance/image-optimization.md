---
title: "Images"
group: "Loading"
order: 5
summary: "How to choose size, format and priority for images, and which of the three your page is getting wrong."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/learn/performance/image-performance
    quotes:
      - "is now the optimal size. Similarly, if the"
      - "In most cases, the human eye is unable to benefit from a DPR of 3."
      - "You can probably use an image that is smaller than the optimal size, without a"
      - "srcset width descriptors must have both sizes attribute and width"
      - "every additional image variant comes at a cost and makes less efficient use of"
      - "Vary response header"
      - "imagery containing sharp edges such as line art"
  - url: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types
    quotes:
      - "when using AVIF, you should include fallbacks to formats with better browser support"
      - "AVIF and WebP have better performance but less broad browser support."
      - "AVIF offers slightly better compression, but is not quite as well-supported in browsers and does not support progressive rendering."
  - url: https://developer.chrome.com/docs/performance/insights/image-delivery
    quotes:
      - "Ideally, your page should never serve images that are larger than the version"
      - "Note: Any images with estimated byte savings less than 4 KiB won't be flagged."
      - "an SVG image can scale to any size"
      - "Large GIFs are inefficient for delivering animated content compared to videos."
  - url: https://web.dev/articles/fetch-priority
    quotes:
      - "Images start at \"Low\" priority by default. At layout time, images within the viewport are boosted to \"High\"."
      - "the first 5 large images are set to \"Medium\""
      - "in an image carousel, only the first visible image needs a higher priority"
  - url: https://web.dev/articles/browser-level-image-lazy-loading
    quotes:
      - "dimensions, unless they're explicitly specified. To let the browser reserve"
  - url: https://developer.chrome.com/docs/performance/insights/lcp-discovery
    quotes:
      - "Use fetchpriority=high on the image element, or on its preload directive."
---

Three things can be wrong with an image: it has more pixels than the screen shows, it is in a heavy format, or it starts loading too late. Fix them in that order. An oversized photo in a modern format is still oversized.

## Send no more pixels than are shown

An image shown 500 CSS pixels wide needs 1,000 pixels on a screen with a device pixel ratio of 2, and 1,500 at a ratio of 3. You can probably go below that without most people noticing, above all at a ratio of 3.[^1] Capping at twice the display size is a sensible default for photographs.

One file cannot fit both a phone and a desktop, so offer several with `srcset`. Width descriptors such as `1000w` only work together with a `sizes` attribute that says how wide the image will be shown.[^1] [Responsive images](doc:concepts/mobile/responsive-images) shows how to write it. A handful of widths is enough: each extra version is another file to cache.[^1]

## Pick the format

| Content | Format |
|---|---|
| Photographs | AVIF or WebP, with JPEG as the fallback[^2] |
| Logos, icons, simple charts | SVG, which scales to any size[^3] |
| Screenshots and hard-edged graphics | Lossless WebP or PNG, since lossy compression leaves marks around sharp edges[^1] |
| Animation | Video. Animated GIFs are inefficient[^3] |

AVIF usually gives the smallest file, but it does not support progressive rendering, so on a slow connection people do not get a rough version first.[^2] Use `<picture>` to offer the formats in order:

```html
<picture>
  <source type="image/avif" srcset="/team.avif">
  <source type="image/webp" srcset="/team.webp">
  <img src="/team.jpg" width="1200" height="800" alt="The team at the workshop">
</picture>
```

An image CDN can choose by the browser's `Accept` header instead, which keeps the HTML short. If your own server does this, send `Vary: Accept`. Otherwise a shared cache may give one browser's format to another.[^1]

## Load the main image first

Chrome starts images at low priority and raises them only after layout shows that they are on screen. It gives the first five large images a medium priority to soften this.[^4] For the one image that is the [largest element on the page](doc:concepts/web-performance/lcp), do not wait for that:

```html
<img src="/hero.avif" fetchpriority="high" width="1600" height="900" alt="...">
```

Mark one image, not five. In a carousel, only the first slide deserves it.[^4] The image must also be a plain `<img>` in the HTML, or the [preload scanner](doc:concepts/web-performance/resource-hints#what-hides-a-file-from-the-preload-scanner) misses it. Images further down the page are for [lazy loading](doc:concepts/web-performance/lazy-loading).

Always set `width` and `height`. Without them, the browser cannot reserve the space,[^5] and the text below jumps when the image arrives.

## Check it

The "Improve image delivery" insight in Lighthouse and DevTools lists oversized and badly compressed images. It leaves out any that would save less than 4 KiB.[^3] "LCP request discovery" checks the priority of the main image.[^6] Rules for being found in image search are on [the image search page](doc:concepts/seo/image-seo).
