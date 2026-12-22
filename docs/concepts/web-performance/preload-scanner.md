---
title: "The preload scanner"
group: "Loading"
order: 3
summary: "How browsers find files early by reading ahead in the HTML, and the common patterns that hide files from them."
status: proven
checked: 2026-12-22
sources:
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
  - url: https://web.dev/articles/fetch-priority
    quotes:
      - "CSS where the media type doesn't match isn't fetched by the preload scanner"
  - url: https://developer.chrome.com/docs/performance/insights/lcp-discovery
    quotes:
      - "Ensure the image is discoverable from the main document (either because it is directly in the HTML, or the image is preloaded)."
---

While the browser waits for a stylesheet or script, a second, lighter parser reads ahead through the raw HTML and starts fetching what it finds.[^1] It needs no setting. Your part is to keep important files where it can see them: as plain tags in the HTML the server sends.

## What hides a file from it

| Pattern | What to do |
|---|---|
| Image set by CSS `background-image`[^1] | Use an `<img>`, or [preload](doc:concepts/web-performance/resource-hints) the image |
| Image with its address in `data-src`, for a lazy-loading script[^1] | Use `src`, with [native lazy loading](doc:concepts/web-performance/lazy-loading) for images further down only |
| Content rendered in the browser by JavaScript[^1] | Render the first screen on the server |
| Script added by an inline script[^1] | Use a normal `<script async src>` tag |
| Stylesheet pulled in by `@import`[^2] | Use a second `<link>` |
| Stylesheet whose `media` does not match[^3] | Nothing. Waiting is correct here |

Web fonts are hidden in the same way as background images, because their addresses are in the CSS. See [fonts](doc:concepts/web-performance/font-loading).

## Tag manager and analytics snippets

Many vendor snippets are inline scripts that build a `<script>` element. Placed after a stylesheet, such a snippet cannot run until the stylesheet has arrived, so its download starts late.[^1] For analytics that is often acceptable, and it leaves bandwidth for the page. For anything visitors see, such as a consent banner or a test variant, it is not. Use the plain tag if the vendor offers one.

Preloading the injected script brings the download forward, but also raises it from low to high priority,[^1] where it competes with your styles and main image.

## Inlining pushes everything back

The scanner can only read HTML that has arrived. Large inline styles, scripts and base64 images delay whatever comes after them. In Google's demonstration on a simulated 3G connection, inlining the CSS and four fonts moved the main image from about 3.5 seconds to just over 7.[^1]

## Check a page

Open the page source, not the Elements panel, and search for the file name of the main image. Elements shows the page after JavaScript has run; the source is what the scanner reads. If the name is missing, the image is found late. The "LCP request discovery" insight in Lighthouse and DevTools makes the same check for the largest image.[^4]
