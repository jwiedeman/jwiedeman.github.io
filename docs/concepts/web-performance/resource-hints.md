---
title: "Resource hints and the preload scanner"
group: "Loading"
order: 2
summary: "When to use preload, preconnect, prefetch and speculation rules, the attributes that make them fail, and the patterns that hide files from the browser's preload scanner."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/learn/performance/resource-hints
    quotes:
      - "preload directives should be limited to late-discovered critical resources."
      - "the crossorigin attribute—or add it for non-CORS requests—then the resource"
      - "reuse the connection opened with the"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/modulepreload
    quotes:
      - "preload just downloads the file and stores it in the cache, while modulepreload gets the module, parses and compiles it, and puts the results into the module map"
  - url: https://web.dev/articles/preconnect-and-dns-prefetch
    quotes:
      - "the browser closes any connection that isn't used within 10 seconds"
      - "The preconnect hint is best used for only the most critical connections."
      - "excessive preconnect hints still consume bandwidth where TLS certificates are concerned"
      - "which usually takes around 20–120 ms"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/prefetch
    quotes:
      - "The result is kept in the HTTP cache on disk."
      - "certain Cache-Control headers could block prefetching (for example no-cache or no-store)"
      - "you are advised to use the Speculation Rules API for document prefetches instead, where it is supported"
      - "useless for resources intended for use by different top-level sites"
  - url: https://web.dev/articles/preload-critical-assets
    quotes:
      - "Unused preloads trigger a Console warning in Chrome, approximately 3 seconds after the load event."
      - "If too many resources are prioritized, effectively none of them are."
      - "Omitting the as attribute, or having an invalid value is equivalent to an XHR request"
  - url: https://web.dev/articles/fetch-priority
    quotes:
      - "Take a Largest Contentful Paint image, which, when preloaded, will still get a low priority."
      - "CSS where the media type doesn't match isn't fetched by the preload scanner"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload
    quotes:
      - "specifying preloading for multiple types of the same resource is discouraged"
  - url: https://developer.chrome.com/blog/lighthouse-13-0
    quotes:
      - "Not enabled due to risks of over recommending."
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/html/elements/link.json
    quotes:
      - "\"safari\": { \"version_added\": \"13.1\", \"flags\": [ { \"type\": \"preference\", \"name\": \"LinkPrefetch\""
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API
    quotes:
      - "This feature is not Baseline because it does not work in some of the most widely-used browsers."
      - "running all JavaScript, and even loading subresources"
  - url: https://developer.chrome.com/docs/web-platform/prerender-pages?hl=en
    quotes:
      - "Energy saver when enabled and on low battery."
      - "which is also explicitly turned off by Chrome extensions such as uBlock Origin"
  - url: https://web.dev/articles/preload-scanner
    quotes:
      - "it examines raw markup in order to find resources to opportunistically fetch before the primary HTML parser would otherwise discover them"
      - "It doesn't scan other resource types, such as CSS which may involve fetches for images referenced by the background-image property."
      - "Because the preload scanner doesn't read the data-src attribute"
      - "any resources in that markup are effectively invisible to the preload scanner"
      - "The preload scanner can't discover the script during the render blocking phase, because it's injected on the client."
      - "the script's priority has been promoted to \"High\""
      - "If you inline too much, you delay the preload scanner from discovering resources later in the document"
      - "The page that inlines everything doesn't paint the LCP image until just over 7 seconds."
  - url: https://web.dev/learn/performance/optimize-resource-loading
    quotes:
      - "style sheets loaded using an @import declaration can't be discovered by the"
  - url: https://developer.chrome.com/docs/performance/insights/lcp-discovery
    quotes:
      - "Ensure the image is discoverable from the main document (either because it is directly in the HTML, or the image is preloaded)."
---

While the browser waits for a stylesheet or script, a second, lighter parser called the preload scanner reads ahead through the raw HTML and starts fetching what it finds.[^12] A file that is an ordinary tag in the HTML your server sends is found this way, and a hint adds little. Hints are for what the scanner cannot see: files [hidden in CSS or JavaScript](#what-hides-a-file-from-the-preload-scanner), connections to other domains, and the next page.

| You know | Use |
|---|---|
| This page needs this exact file, and it is hidden in CSS or JavaScript | `rel="preload"`[^1] |
| This page needs this JavaScript module | `rel="modulepreload"`, which also parses and compiles it[^2] |
| This page needs something from that domain soon, URL unknown | `rel="preconnect"`[^3] |
| The same, for the less important domains | `rel="dns-prefetch"`, which only saves the DNS lookup, usually 20 to 120 ms[^3] |
| The next page will probably need this file | `rel="prefetch"`[^4] |
| The visitor will probably open that page next | Speculation rules[^4] |

## Preload

```html
<link rel="preload" href="/fonts/text.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/hero.avif" as="image" fetchpriority="high">
```

- **`as` is required in practice.** Without it, the browser cannot set the right priority and may fetch the file twice.[^5]
- **Fonts need `crossorigin`, even from your own domain.** Without it the font is downloaded twice. The same happens if you add it to a file that is not fetched with CORS.[^1]
- **Images stay at low priority** when preloaded, unless you add `fetchpriority="high"`.[^6]
- **Preload one format.** A browser that supports both AVIF and WebP would fetch both.[^7]

Every preload competes with the files around it. If everything is a priority, nothing is.[^5] Chrome warns in the console about preloads not used within about three seconds of the load event.[^5] A common cause is a file that was renamed when the hint was not. Lighthouse 13 dropped its preload audit because of the risk of recommending too many.[^8]

## Preconnect

Keep it to the one or two domains that matter most. An unused connection is closed after 10 seconds, and it has cost bandwidth in the meantime.[^3] Fonts and other CORS requests need `crossorigin` here too, or the browser opens a second connection and ignores the first.[^1]

## Prefetch and speculation rules

A prefetched file is kept in the HTTP cache, so a `no-cache` or `no-store` header can defeat it, and browsers that split their cache by site cannot use it on another site.[^4] Safari has it only behind a preference.[^9]

For whole pages, speculation rules are the better tool, though not every major browser has them. They can prefetch a page or prerender it completely.[^10]

```html
<script type="speculationrules">
{ "prefetch": [{ "where": { "href_matches": "/products/*" }, "eagerness": "moderate" }] }
</script>
```

Prerendering runs the page's JavaScript before anyone has seen it.[^10] Check that your analytics waits for the page to be shown, and never prerender a URL that does something, such as "add to cart" or "log out". Chrome skips speculation when Save-Data is on, when an energy saver is on and the battery is low, when memory is short, and when the "Preload pages" setting is off, which uBlock Origin does.[^11] So treat it as a bonus and not as the fix for a slow page.

## What hides a file from the preload scanner

Fix the markup first, and preload only what has to stay hidden.

| Pattern | What to do |
|---|---|
| Image set by CSS `background-image`[^12] | Use an `<img>`, or preload the image |
| Image with its address in `data-src`, for a lazy-loading script[^12] | Use `src`, with [native lazy loading](doc:concepts/web-performance/lazy-loading) for images further down only |
| Content rendered in the browser by JavaScript[^12] | Render the first screen on the server |
| Script added by an inline script[^12] | Use a normal `<script async src>` tag |
| Stylesheet pulled in by `@import`[^13] | Use a second `<link>` |
| Stylesheet whose `media` does not match[^6] | Nothing. Waiting is correct here |

[Web fonts](doc:concepts/web-performance/font-loading) are hidden in the same way as background images, because their addresses are in the CSS.

To check a page, open its source, not the Elements panel, and search for the file name of the main image. Elements shows the page after JavaScript has run; the source is what the scanner reads. The "LCP request discovery" insight in Lighthouse and DevTools makes the same check for the largest image.[^14]

## Tag manager and analytics snippets

Many vendor snippets are inline scripts that build a `<script>` element. Placed after a stylesheet, such a snippet cannot run until the stylesheet has arrived, so its download starts late.[^12] For analytics that is often acceptable, and it leaves bandwidth for the page. For anything visitors see, such as a consent banner or a test variant, it is not. Use the plain tag if the vendor offers one.

Preloading the injected script brings the download forward, but also raises it from low to high priority,[^12] where it competes with your styles and main image.

## Inlining pushes everything back

The scanner can only read HTML that has arrived. Large inline styles, scripts and base64 images delay whatever comes after them. In Google's demonstration on a simulated 3G connection, inlining the CSS and four fonts moved the main image from about 3.5 seconds to just over 7.[^12]
