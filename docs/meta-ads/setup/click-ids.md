---
title: Click IDs and cookies
summary: Meta adds fbclid to ad links; the pixel stores it in the _fbc cookie and a browser ID in _fbp, both on your own domain, and the Conversions API should send both.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/
    quotes:
      - "passed with the URL of an advertiser"
      - "ClickID auto-attachment does not impact other custom tracking parameters you may have enabled."
      - "ClickID value is case sensitive - do not apply any modifications before using"
      - "Meta Pixel automatically stores ClickID value in the `_fbc` browser cookie once available"
      - "When the Meta Pixel is installed on a website, and the Pixel uses first-party cookies, the Pixel automatically saves a unique identifier to an `_fbp` cookie"
      - "subdomainIndex is which domain the cookie is defined on"
      - "creationTime is the UNIX time since epoch in **milliseconds** when the `_fbc` was stored."
      - "with the 90 days expiration time"
      - "We recommend sending the `fbc` parameter with every event you send to the Conversions API."
      - "These values are subject to change over multiple browser sessions"
      - "and not saving an `_fbc` cookie, use the value 1"
      - "you can store and manage the value of the formatted ClickID in your backend storage"
      - "In the cookie, `fbclid` corresponds to the string after the last"
      - "Sharing ClickID can help you attribute more conversions"
      - "fb.1.1596403881668.1116446470"
  - url: https://github.com/meta/capi-param-builder/blob/main/nodejs/capi-param-builder/src/model/Constants.js
    quotes:
      - "static DEFAULT_1PC_AGE = 90 * 24 * 3600; // 90 days"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "`fbc`&lt;br&gt;Click ID  &lt;br&gt;&lt;br&gt;string | **Do not hash.**"
      - "`fbp`&lt;br&gt;Browser ID  &lt;br&gt;&lt;br&gt;string | **Do not hash.**"
      - "the format will contain an additional appendix at the end of each param"
  - url: https://developers.facebook.com/documentation/meta-pixel/support
    quotes:
      - "The webpage does not accept unexpected URL parameters that have been appended to the URL."
      - "causing the URL to break"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "Use the same Meta Pixel (i.e., same Pixel ID and Pixel event name pair) across the relevant domains they want to get conversions from"
  - url: https://raw.githubusercontent.com/facebook/facebook-nodejs-business-sdk/main/CHANGELOG.md
    quotes:
      - "v27.0.1 ### Changed"
      - "it was a browser ID the browser never had"
      - "`fbp` is now filled only from the request's own `_fbp` cookie."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/external-id
    quotes:
      - "We use `fbp` as `external_id` and try to find a match."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameter-builder-library
    quotes:
      - "The appendix field has 8 characters"
order: 7
---

## fbclid

When someone clicks an ad on Facebook or Instagram, Meta adds `fbclid` to the landing page address:[^1]

```
https://www.example.com/?fbclid=IwAR2F4-dbP0l7Mn1...
```

It is case-sensitive, so do not lowercase, trim or rewrite it. It leaves your UTM parameters alone.[^1] If a redirect or link shortener drops the query string, the click ID is lost.

Some sites and shorteners break on the extra parameter: the page returns an error, or refuses an address it does not expect. Meta treats that as the site's fault to fix.[^4] Test your landing page with `?fbclid=test` on the end before spending money on it.

## The two cookies

| Cookie | Holds | Format |
|---|---|---|
| `_fbp` | A random ID for this browser on your site | `fb.1.1596403881668.1116446470` |
| `_fbc` | The last `fbclid` seen | `fb.1.1554763741205.IwAR2F4-dbP0l7Mn1...` |

The pixel writes both on your own domain. It sets `_fbp` only when it is allowed to use first-party cookies. The parts are the prefix `fb`; a subdomain index (`com` = 0, `example.com` = 1, `www.example.com` = 2); the creation time in milliseconds; then the random number or the click ID.[^1]

If you set `_fbc` yourself, Meta recommends [[fact:meta-ads#cookie_lifetime]].[^1] Its open-source parameter builder library uses the same lifetime.[^2] Browsers may [cut that short](doc:concepts/tracking/attribution-windows#the-browser-may-forget-first).

Cookies are per domain. A visitor who moves from `example.com` to `example-shop.com` gets a new `_fbp`, and the `_fbc` does not follow. Use the same dataset ID and event names on both domains, which is what Meta advises for counting conversions across them.[^5]

## Send them with server events

Read both cookies from the request and send them, unhashed,[^3] as `fbp` and `fbc` in `user_data` on every [Conversions API](doc:meta-ads/setup/server-side) event. Send the latest values, since they can change between sessions.[^1]

If there is no pixel, or the cookie is missing but the URL has `fbclid`, build `fbc` yourself:

```
fb.1.<unix time in milliseconds when you first saw it>.<fbclid exactly as received>
```

Use subdomain index `1` when you build it on the server without a cookie. Then store it, either as an `_fbc` cookie set in the HTTP response or in your own database, and replace it only when a different `fbclid` arrives.[^1]

Do not invent an `fbp` in the same way unless you also save it as a cookie. Meta took that out of its Node.js library in version 27.0.1 because it sent "a browser ID the browser never had".[^6]

If you use Meta's parameter builder library, the values carry 8 extra characters at the end.[^8] That is expected.

## Why they matter

Meta says the click ID can help you attribute more conversions.[^1] When an event has no customer ID of yours, Meta uses `fbp` in its place to look for a match.[^7] It also helps with [deduplication](doc:meta-ads/setup/deduplication#the-fallback-fbp-or-external-id). A site that loses these cookies to consent, browser limits or a disabled setting should expect weaker click attribution.
