---
title: "Lazy loading"
group: "Loading"
order: 6
terms: ["lazy loading"]
summary: "When to use loading=\"lazy\" on images and iframes, why it must stay off the first screen, and how it can hide content from Google."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/browser-level-image-lazy-loading
    quotes:
      - "The browser can't lazy-load an image until it knows where the image should be on the page"
      - "Use loading=lazy only for images outside the initial viewport."
      - "No, you can only use it with <img> tags."
      - "On fast connections (4G), we reduced Chrome's distance-from-viewport thresholds from 3000px to 1250px"
      - "changed the threshold from 4000px to 2500px"
      - "These values are hardcoded and can't be changed through the API."
      - "An image with loading=\"lazy\" and fetchpriority=\"high\" is still delayed while"
      - "However, other image hiding techniques, such as using opacity:0"
      - "there are a few edge cases you should be aware of. Without width and height"
  - url: https://developer.chrome.com/blog/lighthouse-13-0
    quotes:
      - "Offscreen images are already deprioritized by the browser so while lazy loading helps reduce bandwidth, it is unlikely to have an impact on what Lighthouse measures."
  - url: https://web.dev/articles/iframe-lazy-loading
    quotes:
      - "Lazy-loading YouTube video embeds saves around 500KB on initial page load"
      - "The loading attribute lets a browser defer loading offscreen iframes and"
  - url: https://web.dev/articles/lcp-lazy-loading?hl=en
    quotes:
      - "Lazy loading only the images below the fold results in a complete reversal of the LCP regression"
      - "twentytwentyone-archive-desktop 2,029 1,759 -13% twentytwentyone-archive-mobile 1,657 1,403 -15%"
      - "the difference in LCP is less than one standard deviation"
      - "the lazy loading technique used by WordPress very clearly helps reduce image bytes at the cost of a delayed LCP"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "Loading is only deferred when JavaScript is enabled. This is an anti-tracking measure"
      - "Lazy-loaded images located in the visual viewport may not yet be visible when the Window load event is fired."
      - "the browser falls back to the source sizes in the list"
      - "This is only valid when combined with loading=\"lazy\""
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/html/elements/img.json
    quotes:
      - "\"web-features:sizes-auto\" ], \"support\": { \"chrome\": { \"version_added\": \"126\" }"
      - "\"firefox\": { \"version_added\": \"150\" }"
      - "\"safari\": { \"version_added\": \"27\", \"partial_implementation\": true"
      - "\"notes\": \"Safari distorts SVG images with both"
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
    quotes:
      - "Google Search does not interact with your page"
      - "If your image or video URLs appear in the src attribute on the <img> or <video> elements in the rendered HTML, your setup works correctly."
---

Add `loading="lazy"` to images and iframes that start below the first screen, and to nothing above it.[^1][^3] It saves data for visitors who never scroll that far. It does little for a speed score: Lighthouse 13 removed its audit for off-screen images because browsers already give them low priority.[^2]

```html
<img src="/footer-map.webp" loading="lazy" width="800" height="400" alt="Map to the office">
<iframe src="https://www.youtube.com/embed/VIDEO_ID" loading="lazy" width="560" height="315" title="Product tour"></iframe>
```

Embeds gain the most, since each one loads a small site of its own. Google measured about 500 KB saved for one YouTube video.[^3]

## Keep it off the first screen

A lazy image cannot be requested until the browser has worked out the layout.[^1] On the main image, that delay goes straight into [LCP](doc:concepts/web-performance/lcp). In lab tests on a demo WordPress site that lazy loaded images on the first screen too, turning lazy loading off improved LCP by 13 to 15% on list pages and made no clear difference on article pages. Lazy loading only the images below the fold removed the delay and still saved the bytes.[^4]

Adding `fetchpriority="high"` to a lazy image does not rescue it, because it is still delayed until it is near the screen.[^1] Content management systems and plugins that add the attribute everywhere are the usual cause, so check the hero image, the logo and the first row of a product list in the page source.

## Details that surprise people

- **Distance.** Chrome starts fetching about 1,250 pixels before the image is reached on a fast connection, and 2,500 on a slow one. You cannot change that.[^1] Requests for images you cannot see yet are normal.
- **Missing dimensions.** Without `width` and `height`, unloaded images take up no space. A long gallery can then appear to fit on one screen, and everything loads at once.[^1]
- **Hidden images.** An image with `display: none` is not fetched. One hidden with `opacity: 0` is.[^1]
- **CSS backgrounds.** The attribute does nothing for them.[^1]
- **The `load` event.** It does not wait for lazy images,[^5] so a script that measures the page at that moment may measure too early.
- **JavaScript off.** Images load normally, as a protection against tracking how far people scroll.[^5]

`sizes="auto"` lets the browser pick from `srcset` by the real width of the image. It only works on lazy images.[^5] It is newer than the rest: MDN's data lists Chrome 126, Firefox 150 and Safari 27, where SVG images that also use `object-fit` come out distorted.[^6] Put normal sizes after it as a fallback, as in `sizes="auto, 100vw"`.[^5]

## Google does not scroll

Google Search does not scroll or click to load content.[^7] The `loading` attribute and scripts based on `IntersectionObserver` are fine. A script that waits for a scroll event can leave images and text out of the index. Test a page with the URL Inspection tool in Search Console, and look for the image address in the `src` attribute of the rendered HTML.[^7]

Lists that load more items as you scroll need separate page addresses too. See [infinite scroll](doc:concepts/seo/infinite-scroll-seo).
