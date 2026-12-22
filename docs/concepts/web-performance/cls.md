---
title: "Cumulative Layout Shift (CLS)"
group: "Core Web Vitals"
order: 4
terms: ["Cumulative Layout Shift", "CLS"]
summary: "How layout shifts are scored, why lab and field results differ, and how to stop images, ads, banners and fonts from moving the page."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - "CLS is a measure of the largest burst of layout shift scores for every unexpected layout shift that occurs during the entire lifecycle of a page."
      - "with less than 1-second in between each shift and a maximum of 5 seconds for the total window duration"
      - "layout shift score = impact fraction * distance fraction"
      - "Good CLS values are 0.1 or less. Poor values are greater than 0.25."
      - "If a new element is added to the DOM or an existing element changes size, it doesn't count as a layout shift—as long as the change doesn't cause other visible elements to change their start position."
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set"
      - "so the layout shift score is 0.75 * 0.25 = 0.1875"
      - "Continuous interactions such as scrolls, drags, or pinch and zoom gestures are not considered \"recent input\""
      - "use transform: translate() instead"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "the CLS score is a unitless value"
      - "Disagreement between the CrUX and Lighthouse CLS scores often indicates post-load CLS."
      - "often these are the ones impacted rather than the elements causing the CLS"
      - "Always include width and height size attributes on your images and video elements."
      - "Layout shifts are highlighted in the Layout shifts track."
      - "Using min-height, as suggested previously, allows the parent element to grow as necessary while reducing the impact of layout shifts"
      - "Removing the space set aside for elements can cause just as much CLS as inserting content."
      - "ensure the element is not part of the document flow by overlaying the content where this makes sense"
      - "font-display: optional can avoid a re-layout as the web font is only used if it is available by the time of initial layout."
      - "Minimize the size differences between the fallback font and the web font using the new size-adjust"
      - "Because modern browsers set the default aspect ratio of images based on an image's width and height attributes, you can prevent layout shifts by setting those attributes"
      - "The live metrics view of the Performance Panel allows monitoring of a web page's CLS score while interacting with the page."
      - "A highly effective technique for keeping CLS scores low is to ensure your web pages are eligible for the back/forward cache (bfcache)."
      - "CLS often happens while the user scrolls through a page, when lazy-loaded content loads fully without space reserved for it."
---

CLS scores how much visible content moves without the visitor having caused it. Good is 0.1 or less, and over 0.25 is poor.[^1] It has no unit.[^2] The [75th percentile rule](doc:concepts/web-performance/core-web-vitals#what-passing-means) applies.

## How a shift is scored

Each shift is the share of the screen affected multiplied by the distance moved, as a share of the screen's longer side. A block that fills half the screen and drops by a quarter of its height affects 75% of the screen, so it scores 0.75 × 0.25 = 0.19.[^1] That one shift is enough to miss the good limit.

Shifts less than a second apart are added up into bursts of at most five seconds. The worst burst of the visit is the score.[^1]

Two things do not count:

- A new or growing element that pushes nothing else. Only moving something already visible is a shift.[^1]
- Shifts within 500 ms of a tap, click or key press. Scrolling does not earn this allowance.[^1]

An accordion that opens at once is therefore free, but one that waits a second for the server is not.

## Find what moved

Record a load in the Performance panel of Chrome DevTools and look at the Layout shifts track. The element named is often the victim, not the cause: look at what appeared above it.[^2]

If real visitors get a worse score than Lighthouse, the shift probably comes after loading.[^2] Open the live metrics view in the same panel, then scroll slowly and use the page while you watch the score. Images that load on scroll without reserved space are a frequent cause.[^2]

## Reserve the space

**Images and video.** Set `width` and `height` on every one. Browsers work out the aspect ratio from them, even when CSS makes the image responsive:[^2]

```html
<img src="/photo.jpg" width="640" height="360" alt="Red canoe on a lake">
```

```css
img { max-width: 100%; height: auto; }
```

**Ads and embeds.** Give the container a `min-height` that suits the size you expect. A taller ad then moves the page less. Keep the space when no ad arrives, because collapsing it is a shift too.[^2]

```css
.ad-slot { min-height: 250px; }
```

**Cookie banners and notices.** Lay them over the page, for example with `position: fixed`, rather than inserting them at the top.[^2]

**Fonts.** Text jumps when the web font replaces a fallback of a different size. `font-display: optional` avoids that by using the web font only if it is ready in time. The other way is to match the fallback's size with `size-adjust`.[^2] See [font loading](doc:concepts/web-performance/font-loading).

**Animations.** Move things with `transform`, not `top` or `left`.[^1]

Pages that can be restored from the browser's back/forward cache also score better, since a visitor who goes back does not see the loading shifts again.[^2]
