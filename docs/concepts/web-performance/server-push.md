---
title: "HTTP/2 server push"
group: "Loading"
order: 9
summary: "Server push no longer works in any major browser. What to remove from your server, and when 103 Early Hints is worth setting up instead."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/blog/removing-push
    quotes:
      - "support of HTTP/2 Server Push will be disabled by default in Chrome 106"
      - "Last updated 2022-08-18"
      - "without a clear net performance gain and in many cases performance regressions"
  - url: https://www.firefox.com/en-US/firefox/132.0/releasenotes/
    quotes:
      - "Support for HTTP/2 Push has been removed due to compatibility issues with various sites. This feature is not currently supported by any other major browser."
  - url: https://developer.chrome.com/docs/web-platform/early-hints
    quotes:
      - "it was extremely hard to avoid pushing subresources that the browser already had"
      - "Early Hints are not useful if your server can send a 200 (or other final responses) right away"
      - "Preload support: Browser Support 103 103 123 x"
      - "Preconnect support: Browser Support 103 103 120 17"
      - "hints that leave the browser in charge of fetching, or connecting to, what it actually needs"
      - "Early Hints at Cloudflare Early Hints at Fastly. Early Hints at Akamai."
      - "may not be the best choice. Note that this concern isn't specific to Early Hints"
      - "most browsers will only accept them over those protocols"
  - url: https://www.rfc-editor.org/rfc/rfc9113.html
    quotes:
      - "PUSH_PROMISE MUST NOT be sent if the SETTINGS_ENABLE_PUSH setting of the"
  - url: https://nginx.org/en/docs/http/ngx_http_v2_module.html
    quotes:
      - "This directive is obsolete since version 1.25.1."
  - url: https://httpd.apache.org/docs/2.4/en/mod/mod_http2.html
    quotes:
      - "HTTP/2 server pushes are enabled by default."
      - "When a link thus specified has the rel=preload"
      - "H2EarlyHints off"
      - "PUSH resources announced with H2PushResource will trigger an interim 103 response before the final response"
      - "Available in version 2.4.58 and later."
  - url: https://nginx.org/en/docs/http/ngx_http_core_module.html
    quotes:
      - "This directive appeared in version 1.29.0."
      - "will be passed to a client."
---

Server push is dead. It let a server send files such as stylesheets before the browser asked for them. Chrome turned it off by default in version 106, in 2022.[^1] Firefox removed it in version 132 and noted that no other major browser supported it.[^2] Any push settings left on a server do nothing for visitors.

## Why it failed

The server could not know what the browser already had, so it kept sending files that were in the cache.[^3] Chrome's and Akamai's studies found no clear gain, and in many cases slower pages.[^1]

## Clean up the server

Leftover configuration is mostly harmless, since a server must not push to a client that has switched the feature off.[^4] Removing it saves the next person from tuning something that has no effect.

- **Nginx:** delete `http2_push` and `http2_push_preload`. Both have been obsolete since version 1.25.1.[^5]
- **Apache:** push is still on by default in `mod_http2`, and `Link: rel=preload` headers trigger it.[^6] Set `H2Push off` and remove any `H2PushResource` lines, unless you use them for Early Hints (below). Keep the `Link` headers if they are useful, because browsers read them as [preload hints](doc:concepts/web-performance/resource-hints).

## Early Hints does the same job better

With status 103, the server sends a short first response that lists the files the page will need, while it is still building the page. The browser then decides what to fetch, and skips what it has.[^3]

```http
HTTP/2 103
link: </css/main.css>; rel=preload; as=style

HTTP/2 200
content-type: text/html
```

It helps only when the server takes noticeable time to produce the HTML. If the page comes straight from a cache, there is no waiting time to fill.[^3] Fix a slow [first byte](doc:concepts/web-performance/ttfb) first if you can.

The two kinds of hint arrived in different versions, and Safari takes only one of them:[^3]

| Browser | Early Hints with `preconnect` | Early Hints with `preload` |
|---|---|---|
| Chrome, Edge | 103 | 103 |
| Firefox | 120 | 123 |
| Safari | 17 | No |

Most browsers accept the hints only over HTTP/2 or HTTP/3.[^3]

- **CDN:** Cloudflare, Fastly and Akamai each document their own support.[^3] This is the least work.
- **Nginx 1.29.0 and later:** the `early_hints` directive passes on a 103 response,[^7] so your application has to send it.
- **Apache 2.4.58 and later:** add hints with `H2EarlyHint` and set `H2EarlyHints on`, which is off by default. With that setting on, files listed with `H2PushResource` are announced in the 103 response too.[^6]

Hint only files whose names are stable. If the hint names last week's `main.fa231e9c.css` and the page asks for a newer one, the browser downloads both.[^3]
