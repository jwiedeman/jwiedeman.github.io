---
title: "Preload, prefetch and preconnect"
group: "Loading"
order: 2
summary: "Which hint to use for which problem, the attributes that make them fail, and when to leave them out."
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
---

A hint helps when the browser would find out too late about something it needs. If the file is already an ordinary tag in the HTML, the [preload scanner](doc:concepts/web-performance/preload-scanner) finds it and a hint adds little.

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
