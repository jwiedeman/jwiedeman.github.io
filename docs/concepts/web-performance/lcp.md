---
title: "Largest Contentful Paint (LCP)"
group: "Core Web Vitals"
order: 2
terms: ["Largest Contentful Paint", "LCP"]
summary: "What counts as the largest element, how to split a slow LCP into four parts, and which fix goes with each part."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/lcp?hl=en
    quotes:
      - "LCP reports the render time of the largest image, text block, or video visible in the viewport, relative to when the user first navigated to the page."
      - "To provide a good user experience, sites should strive to have Largest Contentful Paint of 2.5 seconds or less."
      - "An element with a background image loaded using the url() function"
      - "Elements with an opacity of 0, that are invisible to the user"
      - "Elements that cover the full viewport, that are likely considered as background rather than content"
      - "Placeholder images or other images with a low entropy"
      - "The browser will stop reporting new entries as soon as the user interacts with the page (via a tap, scroll, or keypress)"
      - "LCP includes any unload time from the previous page, connection set up time, redirect time, and other Time To First Byte (TTFB) delays"
  - url: https://developers.google.com/speed/docs/insights/v5/about
    quotes:
      - "LCP [0, 2500ms] (2500ms, 4000ms] over 4000ms"
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - "The time between TTFB and when the browser starts loading the LCP resource."
      - "The time between when the LCP resource finishes loading and the LCP element rendering fully."
      - "If the LCP element doesn't require a resource load to render, this time is 0."
      - "it wouldn't actually improve LCP because the time would just shift to the element render delay subpart"
      - "Never lazy-load your LCP image"
      - "The LCP element is an <img> that is dynamically added to the page using JavaScript."
      - "The LCP element requires a CSS background image."
      - "setting a high priority on more than one or two images makes priority setting unhelpful in reducing LCP"
      - "such as an A/B testing library that's still determining what experiment the user should be in"
      - "Rendering of the entire page is blocked due to stylesheets or synchronous scripts in the <head> that are still loading."
      - "the best option is to serve images from the same origin as your HTML document"
      - "Time to first byte ~40% Resource load delay <10% Resource load duration ~40% Element render delay <10%"
      - "in the Insights of a performance trace including a breakdown of the LCP subpart timings"
  - url: https://web.dev/articles/top-cwv?hl=en
    quotes:
      - "the majority of origins with poor LCP spend less than 10% of their p75 LCP time downloading the LCP image"
  - url: https://web.dev/articles/lab-and-field-data-differences?hl=en
    quotes:
      - "The LCP element identified in a lab test may not be the same LCP element users see when visiting your page."
      - "Different device screen sizes result in different elements being visible within the viewport."
  - url: https://almanac.httparchive.org/en/2025/performance
    quotes:
      - "with 85.3% of desktop pages and 76% of mobile pages having an image as their LCP element"
---

LCP is the time from the start of the visit until the largest image, text block or video in the visible part of the page is drawn. Aim for 2.5 seconds or less.[^1] Over 4 seconds is poor.[^2] The [75th percentile rule](doc:concepts/web-performance/core-web-vitals#what-passing-means) applies.

## Find the LCP element first

It is an image on 76% of mobile pages and 85% of desktop pages, according to HTTP Archive's 2025 Web Almanac.[^6] It can also be a headline, a paragraph, a video or a CSS background image. Chrome skips elements with an opacity of 0, elements that fill the whole viewport, and blurry placeholders with little detail. It stops looking once the visitor taps, scrolls or presses a key.[^1]

Record a load in the Performance panel of Chrome DevTools, which shows LCP and its parts.[^3] The element can differ between phone and desktop, so check both.[^5]

## Split the time into four parts

| Part | What happens | Share on a fast page |
|---|---|---|
| Time to first byte | The HTML starts to arrive | about 40% |
| Load delay | The browser has not yet asked for the image | under 10% |
| Load duration | The image downloads | about 40% |
| Render delay | The image is there but not shown | under 10% |

The shares are Google's guideline. For text in a system font, load delay and load duration are zero.[^3]

Compressing the image is often the wrong place to start: Google found that most sites with poor LCP spend under 10% of it downloading the image.[^4] If something else holds back the drawing, a smaller file only moves the wait to render delay.[^3]

## Fix the part that is slow

**Load delay.** The browser should find the image in the HTML itself. It cannot if a script inserts the image, or if the address is in a stylesheet.[^3] Use a plain `<img>`, or preload the background image:

```html
<img src="/hero.webp" width="1200" height="600" fetchpriority="high" alt="Red canoe on a lake">

<!-- only if the image must stay a CSS background -->
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">
```

Never put `loading="lazy"` on the LCP image, and give `fetchpriority="high"` to no more than one or two images.[^3] Check whether your theme or an image plugin lazy-loads every image. See [lazy loading](doc:concepts/web-performance/lazy-loading).

**Render delay.** Stylesheets and synchronous scripts in the `<head>` hold back the whole page: see [render-blocking resources](doc:concepts/web-performance/render-blocking-resources). An A/B testing script that hides the page while it picks a variant does the same.[^3]

**Load duration.** Serve the right size and format: see [image optimization](doc:concepts/web-performance/image-optimization). Serve the image from the same domain as the page if you can, which saves a connection.[^3]

**Time to first byte.** LCP includes redirects, connection setup and server time.[^1] No image work makes up for a slow server: see [TTFB](doc:concepts/web-performance/ttfb).
