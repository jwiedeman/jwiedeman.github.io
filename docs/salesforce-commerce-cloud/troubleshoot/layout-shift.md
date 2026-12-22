---
title: Layout shift (CLS)
summary: On SFRA, look first at the Einstein recommendation carousel, which is filled after the page loads. Then check image dimensions and fonts.
status: proven
checked: 2026-12-22
sources:
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/client/einsteinCarousel.js.html
    quotes:
      - '$parentElement.find(''.carousel-inner'').html(html);'
      - 'if (recommendedProducts && recommendedProducts.length > 0) {'
      - '$(document).ready(function () {'
      - 'var $recommendationTiles = $(''.einstein-carousel'');'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dynamic-imaging-service.html
    quotes:
      - 'The default parameter for scaleMode is cut.'
      - 'The result is a smaller image in one dimension.'
      - 'If you set scaleMode to fit, it scales the image to the box dimensions that you enter while maintaining the aspect ratio.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-images.html
    quotes:
      - 'When heights is omitted, DIS preserves the original aspect ratio based on sw alone.'
      - 'elements to prevent Cumulative Layout Shift (CLS)'
      - 'Controls scaling behavior: fit (default, fits within sw×sh preserving aspect ratio), cut (fills sw×sh and crops overflow)'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/perf-tips.html
    quotes:
      - 'This allows the browser to reserve the correct space before the media loads, preventing annoying content jumps.'
      - 'Personalized content (like a user''s name or cart quantity) must only render on the client.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-performance.html
    quotes:
      - 'Use optional to eliminate the swap-induced layout shift entirely.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html
    quotes:
      - 'all sections are assembled by Web Adapter and responded to client'
  - url: https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/caching-strategies-sk.html
    quotes:
      - 'Content slots are served within remote includes to allow independent cache control.'
order: 4
---

Find what moved before you change anything. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains how to see the moving element in Chrome and what counts as a good score. This page lists the causes particular to Commerce Cloud.

## Einstein recommendations on SFRA

SFRA's recommendation carousel arrives empty. After the page is ready, a script asks Einstein for products, fetches their tiles and puts them into `.carousel-inner`.[^1] Everything below the carousel moves down at that moment.

Reserve the height of one row of tiles in your cartridge's CSS. Measure your own tiles at each screen width, because these numbers are only an example:

```css
.einstein-carousel .carousel-inner { min-height: 420px; }
@media (max-width: 543.98px) {
  .einstein-carousel .carousel-inner { min-height: 340px; }
}
```

If Einstein has nothing to recommend, the script adds no tiles,[^1] and the reserved space stays blank. A carousel low on the page is therefore a safer choice than one above the product details.

## Content slots arrive with the page

A content slot is a remote include,[^7] which means the server puts it into the page before the browser gets it.[^6] The slot itself does not arrive late. What moves is usually inside it: a banner image without dimensions, or a slider that a script builds after loading.

## Images that change shape

Write `width` and `height` on every plain `<img>` so that the browser can keep the space free. Salesforce gives this advice for both PWA Kit[^4] and Storefront Next.[^3]

The Dynamic Imaging Service can return a different shape from the one you wrote down. It depends on `scaleMode`:[^2]

| `scaleMode` | What comes back when you ask for a width and a height |
|---|---|
| `cut` | The image is cropped to the shape you asked for |
| `fit` | The whole image, smaller than the box on one side |

Always set it yourself, because Salesforce's guides disagree about the default. The Dynamic Imaging guide says `cut`,[^2] and the Storefront Next guide says `fit`.[^3]

With `fit`, product photos of different shapes give tiles of different heights. Use `cut`, or give the image box a fixed `aspect-ratio` in CSS.

On Storefront Next, `<DynamicImage>` keeps the shape of the original file unless you set `heights` as well as `widths`.[^3] Set both in grids where merchandisers upload mixed shapes.

## PWA Kit content that appears late

Cached PWA Kit pages must not contain a shopper's name or cart count, so these are drawn in the browser afterwards.[^4] Keep an empty space of the right size for them in the header.

## Fonts

A web font that replaces the fallback font can change the length of lines. Salesforce's guide for Storefront Next says `font-display: optional` removes this shift completely.[^5] The cost is that some first-time visitors see the fallback font. More options are under [font loading](doc:concepts/web-performance/font-loading).
