---
title: Layout shift
summary: Ecwid holds only 400 pixels open while the store loads, so anything below it jumps. Reserve more height on the container yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-product-browser-c576fyik.js
    quotes:
      - ".ecwid-pb-placeholder{box-sizing:border-box;opacity:0;min-height:400px;padding-top:1px}"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "Ads, embeds, iframes, and other dynamically injected content can all cause content appearing after them to shift down"
      - "Layout shifts are highlighted in the Layout shifts track."
  - url: https://docs.ecwid.com/storefronts/store-configuration-settings/overview.md
    quotes:
      - '<div id="my-store-STOREID"></div>'
      - 'xProductBrowser("id=my-store-STOREID"'
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/page-is-loaded-events
    quotes:
      - "a moment when both DOM and product browser are loaded and ready for customization"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/js/static-page.js
    quotes:
      - "switchToDynamicWhenReadyWithRetries(10);"
      - "var allImagesLoaded = allImagesLoadedInDynamicMarkup();"
      - "switchToDynamicWhenReadyWithRetries(retry - 1); }, 100);"
order: 4
---

An embed that fills in late pushes down whatever is below it.[^2] While it loads, Ecwid's storefront shows an invisible placeholder with a minimum height of 400 pixels.[^1] A grid of products is usually much taller, so the footer, reviews or text under the store jump when it arrives. Before Ecwid's script has run at all, the container is empty and may have no height.

The 400 pixels are not in Ecwid's documentation. We read them in the storefront's code on December 22, 2026, and they may change. [CLS](doc:concepts/web-performance/cls) explains how the shift is scored.

## Reserve the space

The standard embed code draws the store inside a `<div>` whose id is `my-store-` plus your store ID.[^3] Give that element a height, then release it once the store has drawn:

```html
<style>
  #my-store-1003 { min-height: 1400px; }
  @media (max-width: 600px) { #my-store-1003 { min-height: 2200px; } }
</style>

<script>
  (function wait() {
    if (!window.Ecwid || !Ecwid.OnAPILoaded) return setTimeout(wait, 200);
    Ecwid.OnAPILoaded.add(function () {
      Ecwid.OnPageLoaded.add(function () {
        document.getElementById('my-store-1003').style.minHeight = '0';
      });
    });
  })();
</script>
```

Replace `1003` with your store ID. Measure the loaded store on a computer and on a phone, and use a height slightly below each figure. If you reserve too much, the content under the store moves up at release, which is also a shift.

The release matters because the same container later shows the cart, which is short. `OnPageLoaded` runs when the page and the store are both ready.[^4] We have not run this sample on a live store.

If nothing follows the store except the footer, moving other content above it is simpler and works as well.

## WordPress: the swap

On the store's home page, the WordPress plugin first shows a [static snapshot](doc:ecwid/troubleshoot/slow-loading#turn-on-static-pages), then swaps in the working store. It waits for the product images, but only for ten checks, 100 milliseconds apart.[^5] On a slow connection the swap goes ahead with images missing.

Desktop tests can miss this, because the swap starts only after the visitor moves the mouse or touches the page. Load the store page with the network throttled in Chrome's developer tools, move the mouse, and watch the **Layout Shifts** track in the **Performance** panel.[^2]

## Not the store at all

Check which element moved before you change the embed. Cookie notices, announcement bars and web fonts belong to the host site, so fix them there.
