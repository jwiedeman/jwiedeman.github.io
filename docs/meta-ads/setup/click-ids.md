---
title: Click IDs and cookies
summary: Meta adds fbclid to ad links; the pixel stores it in the _fbc cookie and a browser ID in _fbp, both first-party and kept for 90 days, and the Conversions API should send both.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
  - https://web.archive.org/web/20220626014944/https://www.facebook.com/policies/cookies
  - https://developers.facebook.com/docs/meta-pixel/advanced/
order: 7
---

## fbclid

When someone clicks a Meta ad, Meta adds `fbclid` to the landing page address:

```
https://www.example.com/?fbclid=IwAR2F4-dbP0l7Mn1...
```

It is case-sensitive. Do not lowercase, trim or rewrite it. It does not replace your UTM parameters; both arrive together. If a redirect, a link shortener or a form drops the query string, the click ID is lost and so is click attribution for that visit.

## The two cookies

| Cookie | Holds | Format |
|---|---|---|
| `_fbp` | A random ID for this browser on your site | `fb.1.1596403881668.1116446470` |
| `_fbc` | The last `fbclid` seen | `fb.1.1554763741205.IwAR2F4-dbP0l7Mn1...` |

Both are set by the pixel on your own domain, when the pixel's first-party cookie setting is on. The parts are: the prefix `fb`; a subdomain index (`com` = 0, `example.com` = 1, `www.example.com` = 2); the creation time in milliseconds; then the random number or the click ID. Meta's cookie policy gives `_fbp` a lifespan of [[fact:meta-ads#cookie_lifetime]], and Meta recommends setting `_fbc` for the same period.

Cookies are per domain. A visitor who moves from `example.com` to `example-shop.com` gets a new `_fbp`, and the `_fbc` does not follow. Using the same dataset on both domains still lets Meta count conversions on either.

## Send them with server events

Read both cookies from the request and send them, unhashed, as `fbp` and `fbc` in `user_data` on every [Conversions API](doc:meta-ads/setup/server-side) event. Meta recommends sending the latest values, since they change between sessions.

If there is no pixel, or the cookie is missing but the URL has `fbclid`, build `fbc` yourself:

```
fb.1.<unix time in milliseconds when you first saw it>.<fbclid exactly as received>
```

Use subdomain index `1` when you build it on the server. Meta suggests then storing it, either as an `_fbc` cookie set in the HTTP response with a 90-day expiry or in your own database, and replacing it only when a different `fbclid` arrives. Meta's parameter builder library appends extra text to these values; that is expected.

## Why they matter

Meta says sending the click ID lets it attribute more conversions, and `fbp` helps [deduplication](doc:meta-ads/setup/deduplication) and [matching](doc:meta-ads/setup/match-quality). A site whose cookies are blocked by consent, a cookie limit in the browser, or the first-party cookie setting being off will show fewer matched events and weaker click attribution.
