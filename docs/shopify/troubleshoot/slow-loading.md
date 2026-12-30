---
title: Slow pages
summary: Find what makes a Shopify store slow, and fix it in the place Shopify gives you. Usually it is app scripts, the main image or heavy Liquid.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance
    quotes:
      - "On a Shopify storefront, most of that time is Liquid rendering"
      - "Render-blocking stylesheets and scripts in the <head> are the usual reason it's late"
      - "Main-thread work, usually JavaScript, is what makes it slow"
      - "Loops nested across products, variants, or options grow quadratically with catalog size"
      - "Move metafield access outside loops, avoid variant-level metafield checks in loops"
      - "Fade-in and reveal animations delay the LCP event"
      - "Use <img> instead of CSS background images for hero and LCP content"
      - "A for loop's limit reduces the fetch for collection.products and collections. Other arrays need paginate"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform
    quotes:
      - "Shopify provides merchants with a world-class content delivery network (CDN)"
      - "Shopify can send storefront HTML to the browser in two parts, and on most pages it does"
      - "Pages rendered from .liquid templates aren't streamed yet"
      - "Preview themes, the preview bar, and the theme editor aren't streamed"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance
    quotes:
      - "collected directly from your store visitors"
      - "broken down by page type, device category, and geographic region"
      - "Lab tests run on a single device with simulated network throttling"
      - "A single Lighthouse run can vary by 5 to 10 points"
      - "shows the time spent in each section, snippet, and filter"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
    quotes:
      - "This is the highest-impact optimization for improving responsiveness and overall performance"
      - "Use Network Request Blocking to measure the cost of a specific third-party script"
      - "For scripts that must stay, limit where they run"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/never-lazy-load-lcp-image
    quotes:
      - "one of the most common and damaging performance anti-patterns in Shopify themes"
      - "filter automatically applies loading=\"eager\" for sections 1 through 3, and loading=\"lazy\" for sections 4 and later"
      - "hiding the image URL from the preload scanner until JavaScript executes"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/load-critical-resources-before-content-for-header
    quotes:
      - "What sits above the tag reaches the browser first"
      - "Dawn puts {{ content_for_header }} early in the head and loads base.css, its font_face declarations, and its component stylesheets below it"
      - "the Shopify object doesn't exist yet"
      - "the later stylesheet wins"
      - "check components styled through {% stylesheet %} and the .shopify-payment-button area"
      - "captures or rewrites content_for_header turns streaming off for every page that uses that layout"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/fake-performance-apps
    quotes:
      - "detecting when those tools are running and serving altered pages that score well but provide no real benefit"
      - "If scores differ by 20 or more points, then you're likely affected"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "loaded in a `strict` sandbox environment using [web workers]"
      - "The lax sandbox is an iframe element"
order: 3
---

Shopify runs the servers and the network that delivers files,[^2] so a slow store is nearly always slow because of its theme, its images or its apps. You can change all three.

## Measure first

Use the **Web Performance** dashboard in the Shopify admin. It shows real visitors, split by page type, device and region. A Lighthouse score is one test on one simulated device, and it can move 5 to 10 points between runs. Use it to find causes, not to judge the store.[^3]

| What is slow | Look at[^1] |
|---|---|
| The server's first reply ([TTFB](doc:concepts/web-performance/ttfb)) | Liquid |
| First text ([FCP](doc:concepts/web-performance/fcp)) | Stylesheets and scripts in `<head>` |
| The main image ([LCP](doc:concepts/web-performance/lcp)) | That image, then scripts ahead of it |
| Reaction to taps ([INP](doc:concepts/web-performance/inp)) | JavaScript, mostly from apps |
| Content that jumps ([CLS](doc:concepts/web-performance/cls)) | [Layout shift](doc:shopify/troubleshoot/layout-shift) |

## App and tracking scripts

Shopify calls removing unused scripts the change with the highest impact.[^4]

1. In Chrome, open **DevTools → Network**, filter by **JS** and reload. Note every address that is not yours.
2. Match each to an app. Remove those nobody uses, and [clean up the theme](doc:shopify/use/apps#remove-an-app-completely) afterwards.
3. To learn what one costs, block its domain with **Network request blocking** and reload. Compare the two.[^4]
4. Load the rest only where they are needed:

```liquid
{% if request.page_type == 'product' %}
  <script src="https://reviews.example.com/widget.js" defer></script>
{% endif %}
```

Moving a measurement tool from the theme to a [pixel](doc:shopify/setup/add-scripts) takes it out of the page itself: app pixels run in a web worker and custom pixels in an iframe.[^8] They still use the visitor's device and connection, so do not collect them.

Be wary of apps and freelancers that promise a higher speed score. Some code recognizes the testing tool and shows it a different page. If PageSpeed Insights and Lighthouse in your own browser differ by 20 points or more, suspect it.[^7]

## The main image

Lazy-loading it is one of the most common mistakes in Shopify themes. `image_tag` gets this right by default: it loads images in the first three sections at once and later ones lazily. Trouble starts when a theme sets `loading: 'lazy'` itself, or uses a script such as lazysizes that hides the address in `data-src`.[^5]

For a banner that is always at the top, state it:

```liquid
{{ section.settings.image
  | image_url: width: 1600
  | image_tag: loading: 'eager', fetchpriority: 'high', widths: '400,800,1200,1600', sizes: '100vw' }}
```

Use an image tag, not a CSS background, which the browser finds late, and do not fade it in.[^1]

## Liquid

If the first reply is slow, look for:[^1]

- Loops inside loops, such as every variant of every product in a collection. The cost grows with the catalog, so a theme that was fast at launch slows down later
- Metafields read inside a loop. Read one that stays the same for every product, such as a collection's label, once before the loop. A product's own metafield has to stay inside, but avoid reading one for every variant
- Lists fetched whole. `limit` helps for `collection.products` and `collections`; other lists need `paginate`

The **Shopify Theme Inspector** extension for Chrome shows the time spent in each section and snippet.[^3]

For example, a collection showing 24 products with eight variants each runs the inner loop 192 times if every variant is inspected. A product card that needs only the selected variant may not need that loop. Compare the same collection before and after the change and check the price on more than one card.

## The order of things in `<head>`

On most pages Shopify sends everything above `{{ content_for_header }}` to the browser while it is still building the rest.[^2] A main stylesheet above that line starts downloading at once; one below it waits. Shopify's own Dawn theme has its stylesheets below, so themes based on it can gain from the move.[^6]

Check two things afterwards:[^6]

- Scripts that use the `Shopify` object must stay below, because it does not exist yet above the line.
- Your stylesheet now comes before Shopify's own, so it loses where two rules are equally specific. Look at the payment buttons first.

This works only with JSON templates and only on the live theme, so a preview does not show the gain.[^2] A page builder app that rewrites `content_for_header` switches it off for its pages.[^6]
