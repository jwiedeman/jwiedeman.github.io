---
title: "CSS"
group: "Loading"
order: 8
summary: "How to stop stylesheets from holding up the first paint: replace @import, remove and split, load the rest late, and inline only as a last step."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/learn/performance/optimize-resource-loading
    quotes:
      - "CSS resources into a single file, your users are likely downloading more CSS than"
      - "website, it may not be possible to completely eliminate unused CSS—nor should"
      - "style sheets loaded using an @import declaration can't be discovered by the"
      - "written into a single style sheet, avoiding the consecutive request penalty"
  - url: https://developer.chrome.com/docs/devtools/coverage
    quotes:
      - "The Coverage panel lets you record your page and view a report of the total used and unused bytes"
      - "continues the recording while you interact with the page"
  - url: https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js
    quotes:
      - "{id: 'unused-css-rules', weight: 0, group: 'diagnostics'}"
  - url: https://web.dev/articles/defer-non-critical-css
    quotes:
      - "link rel=\"preload\" as=\"style\" requests the style sheet asynchronously."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "inline JavaScript is disallowed by default in a CSP"
      - "you'll still need to refactor code to remove other disallowed patterns, including inline event handlers"
  - url: https://web.dev/articles/fetch-priority
    quotes:
      - "Non-matching CSS (like media=\"print\" stylesheets when the page is loading on a screen, not being printed) are loaded with the lowest priority."
  - url: https://web.dev/articles/extract-critical-css
    quotes:
      - "Most sites should be able to achieve all of our recommended performance targets without implementing this technique."
      - "aim to keep above-the-fold content under 14 KB (compressed)"
      - "10 packets or approximately 14 KB is the maximum that can be transferred in the first roundtrip"
      - "it prevents the browser from caching the CSS for reuse on subsequent page loads"
  - url: https://developer.chrome.com/docs/devtools/performance/selector-stats
    quotes:
      - "use the Selector Stats tab to understand which of your CSS selectors is taking the most time"
      - "The Selector Stats is turned off by default because it adds more overhead to your performance recordings."
---

Stylesheets [block rendering](doc:concepts/web-performance/render-blocking-resources), so what counts is how many bytes, from how many requests in a row, stand before the first paint. Work in this order, because each step is riskier than the one before.

## Replace @import

A stylesheet pulled in with `@import` is invisible to the [preload scanner](doc:concepts/web-performance/resource-hints#what-hides-a-file-from-the-preload-scanner). The browser finds it only after it has downloaded the file that contains it, which puts two blocking requests one after the other. Use a second `<link rel="stylesheet">`. Imports that a preprocessor such as Sass merges into one file at build time are harmless.[^1]

Look for this in themes and in font snippets pasted into a stylesheet.

## Remove and split

Sites that build all their CSS into one file make every page carry the styles of every other page.[^1] The Coverage panel in Chrome DevTools shows how many bytes of each file the page used. It keeps recording while you use the page,[^2] so open the menus, dialogs and error states before you judge a rule unused. A rule for another template or a narrower screen will also look unused.

Move large blocks that belong to one template into their own file. Do not chase zero: some unused CSS is normal.[^1] Lighthouse has an unused CSS audit too, but it has no weight in the performance score.[^3]

## Load the rest without blocking

For styles the first screen does not need, this pattern fetches the file early and applies it when it arrives:[^4]

```html
<link rel="preload" href="/below-fold.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/below-fold.css"></noscript>
```

A content security policy that restricts scripts blocks the inline `onload` handler by default,[^5] and the styles then never apply. A separate file for print, marked `media="print"`, needs no trick: it is fetched at the lowest priority.[^6]

## Inline critical CSS last

Putting the first screen's styles in a `<style>` element saves a request. Google's own guide calls it an advanced technique that can introduce bugs and says most sites can meet its targets without it. The common advice is to keep everything needed for the first screen under about 14 KB compressed, roughly what a server can send in the first round trip.[^7]

The cost is that inlined CSS is not cached for the next page,[^7] and the inlined copy must be regenerated whenever the design changes. It pays on landing pages with many first-time visitors, and less on a site where people view many pages.

## Slow selectors are a different problem

Selector cost shows when something, such as a click, makes the browser recalculate styles across a [large DOM](doc:concepts/web-performance/dom-size). Do not rewrite selectors on principle. If a recording shows long "Recalculate Style" events, turn on "Enable CSS selector stats" in the Performance panel's settings and read the Selector Stats tab, then turn it off again, since it slows the recording.[^8]
