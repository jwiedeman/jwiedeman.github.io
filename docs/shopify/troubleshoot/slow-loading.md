---
title: Slow pages
summary: Find what makes a Shopify store slow. Usually it is app scripts, the main image or heavy Liquid, in that order of ease to fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/never-lazy-load-lcp-image
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/remove-render-blocking-apps
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/load-critical-resources-before-content-for-header
order: 3
---

Shopify runs the servers and the network that delivers files, so a slow store is nearly always slow because of its theme, its images or its apps. You can change all three.

## Measure first

Use the **Web Performance** dashboard in the Shopify admin. It shows real visitors, split by page type and device. A Lighthouse score is one test on one machine; use it to find causes, not to judge the store.

| What is slow | Look at |
|---|---|
| The server's first reply (TTFB) | Liquid |
| First text (FCP) | Stylesheets and scripts in `<head>` |
| The main image (LCP) | That image, then scripts ahead of it |
| Reaction to taps (INP) | JavaScript, mostly from apps |
| Content that jumps (CLS) | [Layout shift](doc:shopify/troubleshoot/layout-shift) |

## App and tracking scripts

1. In Chrome, open **DevTools → Network**, filter by **JS** and reload. Note every address that is not yours.
2. Match each to an app. Remove those nobody uses, and [clean up the theme](doc:shopify/use/apps#remove-an-app-completely) afterwards.
3. To learn what one costs, right-click a request, block its domain and reload. Compare the two.
4. Load the rest only where they are needed:

```liquid
{% if request.page_type == 'product' %}
  <script src="https://reviews.example.com/widget.js" defer></script>
{% endif %}
```

Use `defer` for scripts that depend on each other and `async` for those that stand alone. Moving a measurement tool from the theme to a [pixel](doc:shopify/setup/add-scripts) takes it out of the page. A pixel still costs something, so do not collect them.

Be wary of apps that promise a higher speed score. Some recognize the test and show it a different page.

## The main image

- Do not lazy-load it. This is the most common mistake. Remove `loading="lazy"` and any lazy-load library that hides the address in `data-src`.
- Tell the browser that it matters, and let Shopify make the sizes:

```liquid
{{ section.settings.image
  | image_url: width: 1600
  | image_tag: loading: 'eager', fetchpriority: 'high', widths: '400,800,1200,1600', sizes: '100vw' }}
```

- Use an image tag, not a CSS background. The browser finds backgrounds late.
- Do not fade it in. The animation delays the measurement and the customer.
- Replace a slideshow with one image if you can.

## Liquid

If the first reply is slow, look for:

- Loops inside loops, such as every variant of every product in a collection
- Metafields read inside a loop. Read them once, before it
- Lists without `limit` or `paginate`

The **Shopify Theme Inspector** extension for Chrome shows how long each file takes.

## The order of things in `<head>`

Shopify can send everything above `{{ content_for_header }}` to the browser while it is still building the rest of the page. Put the main stylesheet and fonts above that line, and third-party scripts below it. This works only with JSON templates and only on the live theme, so a preview does not show the gain.
