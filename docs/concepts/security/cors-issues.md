---
title: "CORS"
group: "Headers"
order: 6
terms: ["CORS"]
summary: "Why browsers block requests to another domain, which tracking requests are exempt, and how to set up a collection endpoint of your own."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
    quotes:
      - "let servers describe which origins are permitted to read that information from a web browser"
      - "The only way to determine what specifically went wrong is to look at the browser's console for details."
      - "Not all browsers currently support following redirects after a preflighted request."
      - "the browser will block access to the response, and report a CORS error in the devtools console"
      - "application/x-www-form-urlencoded"
      - "The only type/subtype combinations allowed for the media type specified in the Content-Type header are"
      - "The response to a preflight request must specify Access-Control-Allow-Credentials: true to indicate that the actual request can be made with credentials."
      - "CORS-preflight requests must never include credentials."
      - "preflighted\" requests the browser first sends an HTTP request using the OPTIONS method"
      - "Third-party cookie policies may prevent third-party cookies being sent in requests"
  - url: https://www.w3.org/TR/beacon/
    quotes:
      - "then the request mode is no-cors—similar to an image beacon or"
      - "Otherwise, a CORS preflight is made and the server needs to first allow such requests by returning the appropriate set of CORS headers"
      - "credentials mode include"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/CORS_Security_Cheat_Sheet.html
    quotes:
      - "CORS is not access control."
      - "any other client can send whatever Origin it likes"
      - "CORS doesn't prevent CSRF."
      - "Don't reflect the Origin header without checking it."
      - "a cache can serve a response with one origin's CORS headers to a different origin"
      - "A suffix check for example.com also allows attackerexample.com"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
    quotes:
      - "Cross-origin embedding is typically allowed."
      - "Here are some examples of resources which may be embedded cross-origin"
---

A script on your page may send a request to another domain, but the browser lets it read the answer only if that domain agrees. Cross-Origin Resource Sharing (CORS) is the set of response headers that express the agreement.[^1] The fix for a CORS error is therefore on the server that was called, not in the page.

## Why most tracking works without it

Browsers normally let a page embed files from other domains without CORS, and script tags and pixel images fall in that group.[^4] A beacon with a simple content type needs no permission either: it goes out in "no-cors" mode, like an image beacon.[^2] The tag does not care about the answer.

A tag starts to need CORS when it does one of these:

- It reads the response, as consent and personalization tools do.
- It sends a content type other than `text/plain`, `multipart/form-data` or `application/x-www-form-urlencoded`.[^1] JSON is the usual case.
- It adds a header of its own, for example an API key.

The last two cause a preflight: the browser first asks with an `OPTIONS` request, and sends the data only if the answer is right.[^1]

## Setting up your own collection endpoint

This is where marketing teams meet CORS, for example with a tagging server, a webhook or a lead form that posts to another domain.

1. Answer `OPTIONS` as well as `POST`. The preflight never carries a login,[^1] so an endpoint that demands one first rejects it. Return the CORS headers on error responses too, or every fault looks like a CORS fault in the browser.
2. Name the origin. `sendBeacon` always includes credentials,[^2] and a response with `Access-Control-Allow-Origin: *` is blocked for such requests.[^1] So a JSON beacon to an endpoint that answers `*` fails, although the same address works in a test tool.
3. Send `Access-Control-Allow-Credentials: true` if requests carry credentials, as a JSON beacon does. The preflight has to say so, or the data is never sent.[^1] For plain `fetch` calls that need no cookies, leave it out. It does not guarantee cookies either: [third-party cookie](doc:concepts/tracking/cookie-deprecation) rules may still keep them out.[^1]
4. Post straight to the final address. Not all browsers follow a redirect after a preflight,[^1] so an endpoint that moves from `http` to `https` or adds a slash can lose data in some of them.

```text
Access-Control-Allow-Origin: https://www.example.com
Access-Control-Allow-Methods: POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
Access-Control-Allow-Credentials: true
Vary: Origin
```

Often you can avoid the matter altogether. Serve the endpoint from a path on your own domain, as [server-side tracking](doc:concepts/tracking/server-side-tracking) can, or send the JSON as `text/plain` and parse it on the server.

## Do not open it to everyone

A tempting quick fix is to copy the request's `Origin` into the response. Together with credentials, that lets any website read what your users can read. Compare the origin with a fixed list, as a whole: a check for the ending `example.com` also accepts `attackerexample.com`. Send `Vary: Origin`, or a cache may hand one site's permission to another.[^3]

CORS is not access control. Only browsers obey it, and anything else can send whatever origin it likes. It does not stop forged form submissions either.[^3] An open collection endpoint still needs its own checks against [fake traffic](doc:concepts/security/domain-spoofing).

## Find the cause

JavaScript only learns that the request failed. The reason appears in the browser's console and nowhere else.[^1] Then look at the network panel: a failed `OPTIONS` request points to the preflight, and a missing header on a 500 response means that the server broke first.
