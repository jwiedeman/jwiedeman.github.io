---
title: "Caching"
group: "Loading"
order: 4
summary: "Which Cache-Control header to send for each kind of file, so repeat views are fast and updates still reach people."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc8246.html
    quotes:
      - "Cache-Control: max-age=31536000, immutable"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
    quotes:
      - "the specification recommends about 10%"
      - "instead of implementing that directive, Chrome has changed its implementation so that revalidation is not performed during reloads for subresources"
      - "using the private directive will cause the personalized response to only be stored with the specific client"
      - "returning no-store will not prevent the old response from being reused"
      - "If you do not want a response to be reused, but instead want to always fetch the latest content from the server, you can use the no-cache directive to force validation."
      - "the stored response can be deleted at any time through dashboard operations, API calls, restarts, and so on"
      - "private must be given too, to prevent sharing with other users"
      - "Since this response only indicates \"no change\", there is no response body"
  - url: https://web.dev/articles/http-cache
    quotes:
      - "Leaving out the Cache-Control response header does not disable HTTP caching!"
      - "You can't, at least not without changing the URL of the resource."
      - "This instructs the browser and other intermediate caches (like CDNs) to never store any version of the file."
      - "whose contents are never meant to change, add Cache-Control: max-age=31536000 to your responses"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
    quotes:
      - "Note that no-cache does not mean \"don't cache\"."
      - "the cache could reuse a stale response while it revalidates it to a cache"
  - url: https://web.dev/articles/bfcache
    quotes:
      - "This results in a near instant page navigation for the user."
      - "Never add an unload event listener! Use the pagehide event instead."
  - url: https://developer.chrome.com/docs/web-platform/bfcache-ccns
    quotes:
      - "Other browsers may still block bfcache usage when Cache-Control: no-store is used."
      - "We are completing the final rollout to 100% of users over March and April 2025."
      - "Chrome will evict a page from the bfcache on changes to cookies, or other authorization methods."
  - url: https://developer.chrome.com/blog/http-cache-partitioning
    quotes:
      - "To mitigate these risks, Chrome will partition its HTTP cache starting in Chrome 86."
      - "in the previous example, since the key doesn't match it will not be a cache hit."
  - url: https://developer.chrome.com/docs/performance/insights/cache
    quotes:
      - "All cacheable subresource requests should have a cache lifetime of at least 30 days (2592000 seconds)."
      - "the Size column in the Network panel indicates if a request was actually served from cache"
---

Give every file whose name changes with its content a one-year lifetime, and make the HTML check with the server each time. That one rule covers most sites: the HTML names the current files, and the files never go out of date.

## What to send

| Response | `Cache-Control` |
|---|---|
| Files with a hash or version in the name, such as `app.3f9c1a.js` | `max-age=31536000, immutable`[^1][^3] |
| HTML that is the same for everyone | `no-cache`[^2] |
| Pages for a logged-in person | `private, no-cache`[^2] |
| Files with a fixed name, such as `/logo.png` | A short time, such as `max-age=3600, stale-while-revalidate=86400` |
| Responses that must never be kept, such as a bank statement | `no-store`[^3] |

`no-cache` does not mean "do not cache". The browser keeps a copy but asks before using it.[^4] If nothing has changed, the server answers with status 304 and no body.[^2] `stale-while-revalidate` lets a cache use the old copy while it fetches a new one in the background.[^4]

`immutable` stops the browser from checking again when someone reloads. Chrome has not implemented it, because it already skips that check for the files a page loads.[^2]

## Never put a long lifetime on a name you will reuse

Once a browser holds `style.css` for a year, you cannot call it back. The only way out is a new URL.[^3] Purging the CDN does not touch copies on visitors' devices, and sending `no-store` later does not remove a copy already stored.[^2] Turn on hashed file names in your build tool before you turn on long lifetimes.

## Send a header even when you want the default

A response without `Cache-Control` is still cached. The browser guesses,[^3] and the usual guess is about 10% of the time since the file last changed.[^2] A file untouched for a year may be reused for over a month. This is a common reason why "some people still see the old version".

## no-store slows down the back button

Browsers can keep a whole page in memory and restore it almost instantly when someone goes back.[^5] `no-store` on the HTML has traditionally switched that off. Since spring 2025 Chrome allows it for such pages when it judges that safe, and drops the page if cookies change. Other browsers may still refuse.[^6] Use `no-store` only for sensitive pages. An `unload` event listener, often from an old third-party script, also gets in the way; `pagehide` is the replacement.[^5]

## Shared CDN copies no longer help

Loading a popular library or font from a public CDN does not mean visitors already have it. Chrome has split its cache by site since version 86, so a file fetched on one site is downloaded again on the next.[^7]

## Check it

Open the Network panel in DevTools with "Disable cache" off and load the page twice. The Size column shows what came from the cache.[^8] Lighthouse expects files to be cacheable for at least 30 days,[^8] so it will flag the short time given to fixed names above. You cannot change the headers on another company's file, so ignore those entries or [remove the script](doc:concepts/web-performance/third-party-scripts).

Caching at the edge, and purging it, is covered in [CDN configuration](doc:concepts/infrastructure/cdn-configuration).
