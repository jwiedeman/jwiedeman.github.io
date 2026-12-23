---
title: "Request waterfalls"
group: "Network"
order: 2
summary: "How to read a network waterfall, spot files that wait for other files, and break the chain."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To emulate how a first-time user experiences your site, check the Disable cache checkbox."
      - "select the corresponding preset from the Throttling drop-down menu"
      - "Use the Waterfall to view the timing of requests in relation to one another."
      - "To view the initiators and dependencies of a request, hold Shift and hover over the request"
      - "DevTools colors initiators green, and dependencies red."
      - "There are already six TCP connections open for this origin, which is the limit."
      - "Waiting for server response. The browser is waiting for the first byte of a response"
      - "Queueing. The browser queues requests before connection start and when"
      - "Content download. The browser is receiving the response"
      - "Initial connection. The browser is establishing a connection, including TCP handshakes or retries and negotiating an SSL."
  - url: https://web.dev/learn/performance/optimize-resource-loading
    quotes:
      - "results in what is known as a request chain"
      - "can't be discovered by the preload scanner, and therefore become late-discovered render-blocking resources"
  - url: https://web.dev/articles/preload-scanner
    quotes:
      - "The preload scanner can't discover the script during the render blocking phase, because it's injected on the client."
      - "It doesn't scan other resource types, such as CSS which may involve fetches for images referenced by the background-image property."
      - "Because the preload scanner doesn't read the data-src attribute"
  - url: https://developer.chrome.com/docs/performance/insights/network-dependency-tree
    quotes:
      - "Network dependency tree | Performance insights"
      - "Avoid chaining critical requests by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources"
  - url: https://web.dev/articles/preload-critical-assets
    quotes:
      - "Unused preloads trigger a Console warning in Chrome, approximately 3 seconds after the load event."
      - "If too many resources are prioritized, effectively none of them are."
  - url: https://developer.chrome.com/blog/removing-push
    quotes:
      - "support of HTTP/2 Server Push will be disabled by default in Chrome 106"
      - "103 Early Hints is a much less error-prone alternative"
---

A waterfall chart draws one bar for each file a page loads, placed by when it started and how long it took. Bars that start together are healthy. Bars that form a staircase, each starting where the last one ended, mean that files are waiting to be discovered. Every step costs at least one trip to the server, however small the file is.

## Read the chart

In Chrome DevTools, open **Network**, tick **Disable cache**, choose a slow profile in the throttling menu and reload. The **Waterfall** column shows how requests relate in time. Hold **Shift** and move over a request: the file that caused it turns green, and the files it caused turn red.[^1]

Then select a request and open **Timing**. The longest phase tells you the kind of problem:[^1]

| Longest phase | What it means | Where to go |
|---|---|---|
| Queueing or stalled | More important files went first, or six connections to that host were already open (HTTP/1.1 only) | Turn on HTTP/2 or [HTTP/3](doc:concepts/infrastructure/http3-adoption) |
| DNS lookup, initial connection | A new hostname | [DNS lookup time](doc:concepts/infrastructure/dns-resolution), or host the file yourself |
| Waiting for server response | The server is slow | [Time to first byte](doc:concepts/web-performance/ttfb) |
| Content download | The file is large, or the connection slow | Compress it or send less |

If no phase is long but the bar starts late, the problem is a chain. Look at what came before it.

## Where chains come from

Browsers scan the HTML ahead of time and start loading what they find there. A file mentioned anywhere else has to wait until the file that mentions it has arrived. The usual cases:

- **`@import` in a stylesheet.** The second stylesheet is unknown until the first has been downloaded, and the page cannot be drawn without it.[^2]
- **Background images and fonts.** They are named inside CSS, which the scanner does not read.[^3]
- **Scripts added by scripts.** A script injected by JavaScript is invisible to the scanner.[^3] Everything in a tag manager loads this way: page, container, vendor's loader, vendor's main file, then its settings.
- **Lazy-loading libraries** that keep the image address in `data-src`.[^3] This hurts when it is applied to an image at the top of the page.
- **Pages built in the browser.** The HTML is empty, the script loads, asks an API for data, and only then learns which images it needs.
- **Redirects**, which add a trip before anything starts.

For tags, a long chain is often acceptable, because analytics does not hold up the page. Shorten the chain that leads to the first visible content, and leave the rest. Chrome's **Performance** panel lists it as the network dependency tree.[^4]

## Break the chain

Try these in order. The first ones remove a step; the last ones only hide it.

1. **Delete the file**, or merge it into the one that calls for it.
2. **Name it in the HTML.** Replace `@import` with a `<link>`, and `data-src` on the main image with a plain `src`.
3. **Load data on the server** and send it with the page.
4. **Preload what must stay in CSS**, such as the main font or a background image:

   ```html
   <link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
   ```

   Keep it to one or two files. If everything has priority, nothing has. Chrome warns in the console about a preload that is not used within about three seconds of the load event.[^5]
5. **Send Early Hints** (status 103) if your server or CDN supports them. They tell the browser what to load while the page is still being built. Older guides recommend HTTP/2 server push for this; Chrome turned it off by default in version 106.[^6]

Measure again with the same throttling. The staircase should be shorter and the first content earlier. If the bars moved but the page does not appear sooner, the chain you fixed was not the one that mattered. [Files that block rendering](doc:concepts/web-performance/render-blocking-resources) are the next place to look.
