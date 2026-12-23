---
title: "Render-blocking files"
group: "Loading"
order: 1
summary: "Which stylesheets and scripts hold up the first paint, how to find them, and what to do with each."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/learn/performance/understanding-the-critical-path
    quotes:
      - "the browser avoids rendering any more content until it has completed"
      - "any parser-blocking resources in the <head> effectively"
      - "now also Chrome) only block rendering of content below the"
      - "and only if the resource actually delays page rendering"
  - url: https://web.dev/learn/performance/optimize-resource-loading
    quotes:
      - "browser blocks parsing and rendering until the script is downloaded, parsed, and"
      - "wait for any in-flight render-blocking CSS resources to arrive and be"
      - "deferred automatically"
      - "additionally, async scripts may execute out-of-order, while defer scripts"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
    quotes:
      - "Scripts with the defer attribute will execute in the order in which they appear in the document."
      - "once the download is complete, the script will execute, which blocks the page from rendering"
      - "Scripts are not render-blocking by default; if a script element does not include type=\"module\", async, or defer, then it blocks parsing, not rendering."
      - "Only script elements in the document's <head> can possibly block rendering."
  - url: https://web.dev/articles/fetch-priority
    quotes:
      - "Non-matching CSS (like media=\"print\" stylesheets when the page is loading on a screen, not being printed) are loaded with the lowest priority."
  - url: https://developer.chrome.com/docs/performance/insights/render-blocking
    quotes:
      - "This insight highlights requests that prevented the first paint of the page."
      - "Reduce the content of CSS or scripts to just what is necessary for the first paint."
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/html/elements/script.json
    quotes:
      - "\"web-features:blocking-render\" ], \"support\": { \"chrome\": { \"version_added\": \"105\" }"
      - "\"safari\": { \"version_added\": \"18.2\" }"
      - "\"firefox\": { \"version_added\": \"162\" }"
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/browsers/firefox.json
    quotes:
      - "\"162\": { \"release_date\": \"2026-12-08\""
---

A page stays blank until the browser has the stylesheets it has found so far and has run every ordinary script in the `<head>`. Each such file on a slow server delays [First Contentful Paint](doc:concepts/web-performance/fcp) for the whole page. The fix is to decide, file by file, whether the first screen needs it.

## What blocks and what does not

| In the page | Effect |
|---|---|
| `<link rel="stylesheet">` or `<style>` | Nothing further is rendered until it is processed. In Chrome and Firefox, a stylesheet in the body holds up only the content below it[^1] |
| `<script src>` with no attribute | Stops parsing until it is downloaded and run, so in the `<head>` it blocks rendering too[^2] |
| `<script async>` | Downloads alongside parsing, runs as soon as it arrives and can still interrupt rendering then[^3] |
| `<script defer>` | Downloads alongside parsing, runs after it, in document order[^3] |
| `<script type="module">` | Deferred automatically[^2] |
| Stylesheet with a `media` value that does not match, such as `print` | Fetched at the lowest priority[^4] |

A script also waits for any stylesheet still loading before it, because it might read those styles.[^2] One slow stylesheet can therefore hold back a script that looks unrelated, and everything the script holds back in turn.

## Find the files that matter

Lighthouse and the DevTools Performance panel share an insight called "Render-blocking requests", which lists the requests that prevented the first paint.[^5] Lighthouse reports a file only if it really delays rendering, so a page can have more blocking files than the report shows.[^1] Start with files from other domains, because each one also needs a new connection.

## Deal with each file

1. Delete it if nothing uses it. This is the only fix with no side effects.
2. Give scripts `defer` if they need the page or each other, and `async` if they stand alone, as most analytics tags do. Async scripts may run in any order,[^2] so an inline script that calls an async library must cope with the library not being there yet.
3. Cut stylesheets down to what the first screen needs. [CSS](doc:concepts/web-performance/css-optimization) covers splitting, `@import` and inlining.
4. Leave the rest blocking. The main stylesheet should block: without it, visitors see an unstyled page that then jumps into shape.

Do not put `defer` on a script that has to change the page before it is seen, such as an A/B test or a theme switch. It would run after the original version is visible.

## Block on purpose

`blocking="render"` tells the browser to hold rendering for a script without stopping the parser. It works only in the `<head>`.[^3] MDN's compatibility data lists it from Chrome 105, Safari 18.2 and Firefox 162.[^6] The Firefox version came out on December 8, 2026.[^7] Browsers without it treat the script as an ordinary async one.

```html
<script src="/variant.js" async blocking="render"></script>
```

It is better than a plain blocking script for the case above, but the blank screen lasts just as long as the download.
