---
title: "First Contentful Paint (FCP)"
group: "Other measurements"
order: 2
terms: ["First Contentful Paint", "FCP"]
summary: "When a visitor first sees anything, and how the gaps between TTFB, FCP and LCP tell you where a slow page is stuck."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/fcp?hl=en
    quotes:
      - "when any part of the page's content is rendered on the screen"
      - "\"content\" refers to text, images (including background images), <svg> elements, or non-white <canvas> elements"
      - "Good FCP values are 1.8 seconds or less. Poor values are greater than 3.0 seconds"
      - "FCP includes any unload time from the previous page, connection set up time, redirect time, and Time To First Byte (TTFB)"
  - url: https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint?hl=en
    quotes:
      - "Lighthouse desktop FCP thresholds"
      - "0–0.9 Green (fast) 0.9–1.6 Orange (moderate) Over 1.6 Red (slow)"
      - "One issue that's particularly important for FCP is font load time."
  - url: https://web.dev/articles/vitals?hl=en
    quotes:
      - "are both useful in diagnosing issues with LCP (slow server response times or render-blocking resources, respectively)"
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - "A large delta between TTFB and FCP could indicate that the browser needs to download a lot of render-blocking assets."
      - "a classic sign of a site that relies heavily on client-side rendering"
      - "A high TTFB can be due to multiple server redirects"
      - "A large delta between FCP and LCP indicates that the LCP resource is either not immediately available for the browser to prioritize"
  - url: https://developers.google.com/speed/docs/insights/v5/about
    quotes:
      - "PSI reports real users' First Contentful Paint (FCP), Interaction to Next Paint (INP), Largest Contentful Paint (LCP)"
      - "PSI also reports experiences for the experimental metric Time to First Byte (TTFB)."
---

FCP is the time from the start of the visit until the browser draws the first text, image, SVG or non-white canvas. Good is 1.8 seconds or less, and over 3 seconds is poor.[^1] Lighthouse is stricter on desktop, where good ends at 0.9 seconds.[^2]

It is not a Core Web Vital. Its use is in explaining a slow [LCP](doc:concepts/web-performance/lcp).[^3] A page can also have a good FCP and still be slow: a logo or a loading spinner is enough to stop the clock.

## Read it between TTFB and LCP

PageSpeed Insights shows all three, from real visits.[^5] The largest gap tells you where to look.[^4]

| Large gap | Likely cause | Go to |
|---|---|---|
| Start to TTFB | Redirects, slow server, no cache | [TTFB](doc:concepts/web-performance/ttfb) |
| TTFB to FCP | Stylesheets and scripts that block drawing, or a page built by JavaScript | [Render-blocking resources](doc:concepts/web-performance/render-blocking-resources) |
| FCP to LCP | The main image is found late, or other work goes first | [LCP](doc:concepts/web-performance/lcp) |

FCP includes the whole of TTFB.[^1] If the first byte takes 1.5 seconds, the stylesheet has 0.3 seconds left, and the server is the thing to fix.

## Shorten the gap after TTFB

- Remove or defer scripts in the `<head>`. Check what the tag manager, A/B testing and chat tools add there.
- Cut unused CSS and load the rest late: see [CSS optimization](doc:concepts/web-performance/css-optimization).
- Keep text visible while fonts load. Lighthouse's documentation singles out font loading as important for FCP.[^2] See [font loading](doc:concepts/web-performance/font-loading).
- If the HTML arrives empty and JavaScript fills it, render the first view on the server.

An anti-flicker snippet, which hides the page until an A/B test is ready, delays FCP by design. Shorten its timeout, or limit it to the pages under test.
