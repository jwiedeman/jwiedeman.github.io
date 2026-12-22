---
title: "JavaScript and search"
group: "Crawling and indexing"
order: 17
summary: "How Google renders JavaScript pages, what its renderer will not do, and which crawlers run no JavaScript at all."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
    quotes:
      - "Googlebot queues all pages with a 200 HTTP status code for rendering, unless a robots meta tag or header tells Google not to index the page."
      - "The page may stay on this queue for a few seconds, but it can take longer than that."
      - "a headless Chromium renders the page and executes the JavaScript"
      - "Google Search won't render JavaScript from blocked files or on blocked pages."
      - "not all bots can run JavaScript"
      - "Google can only discover your links if they are <a> HTML elements with an href attribute."
      - "you shouldn't use JavaScript to change the canonical URL to something else than the URL you specified as the canonical URL in the original HTML"
      - "which means using JavaScript to change or remove the robots"
      - "Use a JavaScript redirect to a URL for which the server responds with a 404 HTTP status code"
      - "to error pages using JavaScript."
      - "WRS may ignore caching headers."
      - "you can use JavaScript to generate the required JSON-LD"
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript
    quotes:
      - "Local Storage and Session Storage data are cleared across page loads."
      - "HTTP Cookies are cleared across page loads."
      - "Expect Googlebot to decline user permission requests."
      - "It does not support other types of connections, such as WebSockets or WebRTC connections."
      - "you can't rely on URL fragments to work with Googlebot"
      - "they often report a 200 HTTP status code instead of the appropriate status code"
      - "Client-side analytics may not provide a full or accurate representation of Googlebot and WRS activity on your site."
      - "use the Rich Results Test or the URL Inspection Tool in Search Console"
      - "You can see loaded resources, JavaScript console output and exceptions, rendered DOM, and more information."
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
    quotes:
      - "Google Search does not interact with your page."
  - url: https://developers.google.com/search/docs/crawling-indexing/googlebot
    quotes:
      - "Googlebot crawls the first 2MB of a"
      - "and each resource fetch is bound by the same"
      - "The file size limit is applied on the uncompressed"
      - "Once the cutoff limit is reached, Googlebot stops the fetch"
  - url: https://blogs.bing.com/webmaster/october-2019/The-new-evergreen-Bingbot-simplifying-SEO-by-leveraging-Microsoft-Edge
    quotes:
      - "Bing is adopting Microsoft Edge as the Bing engine to run JavaScript and render web pages"
  - url: https://vercel.com/blog/the-rise-of-the-ai-crawler
    quotes:
      - "17 Dec 2024 5 min read"
      - "ChatGPT and Claude crawlers do fetch JavaScript files (ChatGPT: 11.50%, Claude: 23.84% of requests), they don't execute them"
      - "AppleBot renders JavaScript through a browser-based crawler"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "index URLs that return a 4xx status code, and URLs that are already indexed"
      - "Any content Google receives from URLs that return a 4xx status code is"
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering
    quotes:
      - "Dynamic rendering is a workaround and not a recommended solution, because it creates additional complexities and resource requirements."
---

Google runs JavaScript, so a page built in the browser can be indexed. It is still the riskier choice: rendering is an extra step that can fail, and other crawlers may skip it. Send the main text, links, title and robots tag in the HTML from the server, and let scripts add the rest.

## How Google handles a JavaScript page

Googlebot fetches the HTML, then puts every page with a 200 status in a queue for rendering, unless a robots tag says not to index it. The wait may be a few seconds or longer. A headless Chromium then runs the scripts, and Google indexes the resulting HTML.[^1]

Bing announced in 2019 that it renders pages with the engine of Microsoft Edge.[^5]

Crawlers for AI assistants are another matter. A December 2024 study by Vercel, a hosting company that sells server rendering, found that the crawlers of ChatGPT and Claude fetched JavaScript files but did not run them. Apple's crawler did.[^6] That may have changed since. The safe assumption is Google's own: not all bots can run JavaScript.[^1]

## Content Google never sees

| Cause | Why it fails |
|---|---|
| Text loaded after a click or scroll | Google does not interact with the page[^3] |
| Links on `<div>` or `<button>` elements | Only `<a>` elements with an `href` are reliably discovered[^1] |
| Views that change after a `#` | Fragments are not treated as separate pages. Use real addresses and the History API[^2] |
| Scripts blocked in robots.txt | Blocked files are not run[^1] |
| State kept in cookies or browser storage | Cleared between page loads[^2] |
| Content behind a permission prompt | Googlebot declines[^2] |
| Data sent over WebSockets or WebRTC | Not supported. Offer an HTTP fallback[^2] |
| Anything past the first 2 MB of a file | The rest is cut off. The limit is on uncompressed size and applies to the HTML and to each script on its own[^4] |

For the last row, check pages that embed their whole data set as JSON in the HTML, ahead of the content.

## Tags that scripts should not change

- **`noindex`.** If the HTML from the server contains it, Google may skip rendering, so a script that removes it later may never run.[^1] Do not ship `noindex` as a default to be switched off.
- **Canonical tag.** Set it in the HTML. If a script must set it, leave it out of the HTML, so that the two never disagree.[^1] More on [canonical tags](doc:concepts/seo/canonical-issues).
- **Structured data** may be added by script.[^1] Crawlers that do not run scripts will miss it.

## Error pages that say 200

A single-page app often answers every address with a 200 status, even when its own screen says "not found". Those errors can end up in the index.[^2] Best is a server that returns a real 404. If yours cannot, Google accepts two substitutes: redirect by script to an address where the server returns 404, or add `noindex` to the error view by script.[^1]

The reverse is worse. Google ignores the content of any address that answers with a 404 and does not index it,[^7] whatever a script draws there later. Check this if your static host serves the app through its 404 page: visitors see a working page, and Google sees none.

## Test what was rendered

1. Open the page source in the browser, not the inspector, and search for a sentence from the page. If it is there, no rendering is needed.
2. If not, run the address through URL Inspection in Search Console, or the Rich Results Test. Both show the rendered DOM, the loaded resources and the console errors.[^2]
3. Look for the sentence in that HTML, and check that links have an `href`.

Do not use your analytics to judge Googlebot's visits: its renderer may skip such requests.[^2] Use server logs.

If a fix does not show up, Google may be running an old script. Its renderer can ignore cache headers, so put a content hash in file names.[^1]

## Fixes, in order of preference

Render on the server, or build static pages. Most frameworks can do either, and it helps every crawler as well as [loading speed](doc:concepts/web-performance/lcp). Serving ready-made HTML only to crawlers, known as dynamic rendering, is something Google calls a workaround and does not recommend.[^8]

Endless lists have their own page: [infinite scroll](doc:concepts/seo/infinite-scroll-seo).
