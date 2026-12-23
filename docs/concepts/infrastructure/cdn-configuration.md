---
title: "CDN configuration"
group: "Servers"
order: 1
terms: ["CDN"]
summary: "What a CDN caches by default, how to control it, and the settings that go wrong: campaign links, private pages, and visitor addresses."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - "The Cloudflare CDN does not cache HTML or JSON by default."
      - "Cloudflare only caches based on file extension and not by MIME type."
  - url: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html
    quotes:
      - "the default TTL (Time to Live) is 24 hours"
      - "CloudFront supports the Stale-While-Revalidate and Stale-If-Error cache control directives."
  - url: https://developers.cloudflare.com/cache/concepts/cache-responses/
    quotes:
      - "The CF-Cache-Status header output indicates whether a resource is cached or not."
      - "The response is eligible for cache but was not present in Cloudflare's cache at request time, so it was served from the origin web server."
      - "but the origin response was ultimately not cacheable"
      - "Cloudflare determined at request time that the asset is not eligible for cache, so the request went to the origin web server without a cache lookup."
      - "It is the number of seconds an asset has been in Cloudflare's cache since it was admitted or last revalidated"
  - url: https://www.rfc-editor.org/rfc/rfc9111.html
    quotes:
      - "maximum age specified by this directive overrides the maximum age specified by either the max-age directive or the Expires header field"
      - "a shared cache MUST NOT store the response"
      - "does not inhibit caching; a cacheable response with a Set-Cookie header field can be (and often is) used to satisfy subsequent requests to caches"
  - url: https://www.rfc-editor.org/rfc/rfc9213.html
    quotes:
      - "Because it is often desirable to control these different classes of caches separately"
  - url: https://developers.cloudflare.com/cache/concepts/cdn-cache-control/
    quotes:
      - "CDN-Cache-Control is a response header field set on the origin to separately control the behavior of CDN caches from other intermediaries"
      - "Cache-Control, if also returned by the origin, is proxied as is and does not affect caching decisions made by Cloudflare."
      - "Use CDN-Cache-Control headers in conjunction with Cache-Control headers to specify when to serve stale content in the case of error"
  - url: https://developers.cloudflare.com/cache/how-to/set-caching-levels/
    quotes:
      - "Standard (Default): Delivers a different resource each time the query string changes."
      - "Ignore Query String only disregards the query string for static file extensions."
  - url: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html
    quotes:
      - "By default, only the following components of the request are included in the cache key"
      - "This request is for the same object as the previous request"
      - "It has a different URL query string"
      - "When a value in the viewer request determines the response that your origin returns, you should include that value in the cache key."
  - url: https://developers.cloudflare.com/cache/concepts/cache-behavior/
    quotes:
      - "edge cache TTL is explicitly set using either the \"Ignore cache-control header and use this TTL\""
      - "In this case, Cloudflare removes the Set-Cookie and the asset is cached."
  - url: https://www.rfc-editor.org/rfc/rfc5861.html
    quotes:
      - "when an error is encountered, a cached stale response MAY be used to satisfy the request"
  - url: https://developers.cloudflare.com/support/troubleshooting/restoring-visitor-ips/restoring-original-visitor-ips/
    quotes:
      - "a Cloudflare IP address is logged by default"
      - "The original visitor IP address appears in an appended HTTP header called CF-Connecting-IP."
      - "Allowlisting Cloudflare IP ranges or using global AOP alone does not identify your zone"
      - "we recommend mutual TLS (mTLS) using zone-level or per-hostname Authenticated Origin Pulls"
      - "They do not authenticate users or clients, or verify that traffic passed through your zone."
  - url: https://developers.cloudflare.com/cache/how-to/cache-rules/settings/
    quotes:
      - "Enterprise customers have these additional options for custom Cache Keys"
      - "All query string parameters except and enter an exception"
      - "or Ignore query string (also available for Pay-as-you-go customers)"
  - url: https://developers.cloudflare.com/cache/concepts/cache-control/
    quotes:
      - "The stale-if-error directive is ignored if Always Online is enabled or if an explicit in-protocol directive is passed."
      - "or an applicable s-maxage or proxy-revalidate cache-response-directive"
---

A content delivery network answers visitors from servers near them, using copies of your files. Switching one on is easy. The work is in deciding what it may copy, for how long, and what counts as the same page. Those three settings cause nearly every CDN problem. Caching in the visitor's own browser is covered in [caching](doc:concepts/web-performance/caching).

## What is cached if you change nothing

It depends on the vendor, so do not assume your pages are cached.

- **Cloudflare** caches by file extension. HTML and JSON are not cached by default,[^1] so each page view still reaches your server unless you add a cache rule.
- **Amazon CloudFront** keeps objects for 24 hours by default when no cache policy is in use.[^2]

Request the same URL twice and read the response headers:

```bash
curl -sI https://www.example.com/ | grep -iE 'cache|age'
```

On Cloudflare, `CF-Cache-Status` gives the reason. `Age` is the number of seconds the copy has been held.[^3]

| Status | Meaning | What to do |
|---|---|---|
| `HIT` | Served from the cache | Nothing |
| `MISS` | Could be cached, but no copy was there yet | Request it again. If it never turns into a hit, traffic is thin or the URL keeps changing |
| `DYNAMIC` | Not eligible for caching | Add a rule if it should be |
| `BYPASS` | Eligible, but the response said no | Look at the `Cache-Control` and `Set-Cookie` your server sends |

## Set separate lifetimes for the CDN and the browser

You can clear a CDN's cache. You cannot clear a visitor's browser. So give the CDN a long lifetime and the browser a short one for anything whose URL stays the same:

```http
Cache-Control: public, max-age=0, s-maxage=86400
```

`s-maxage` applies only to shared caches such as a CDN, and overrides `max-age` there.[^4] A newer header, `CDN-Cache-Control`, does the same job separately,[^5] and Cloudflare supports it.[^6] Then clear the CDN as part of each release. Files with a hash in their name need no clearing, because a new version has a new URL.

## Stop campaign links from missing the cache

An ad click arrives as `/sale?gclid=…` with a value that is different for each visitor. If the query string is part of what identifies a page, each paid click is a miss, and your most expensive traffic gets your slowest pages.

Cloudflare counts the query string by default. Its **Ignore Query String** level helps static files only,[^7] so cached HTML needs a cache rule. Choosing which parameters count is limited to Enterprise customers; pay-as-you-go customers can only ignore the whole query string,[^12] which is safe only on pages where no parameter changes the content. CloudFront leaves the query string out by default.[^8] There the risk is the opposite: `?page=2` returns page 1 until you include that parameter.

Where you have the choice, list the parameters that change the page and ignore the rest. The scripts in the browser still see the full address, so analytics loses nothing.

## Never cache a page that belongs to one person

If a logged-in page gets into a shared cache, the next visitor sees someone else's account. Three points prevent it:

- Send `Cache-Control: private` or `no-store` on account, cart and checkout pages. A shared cache must not store a `private` response.[^4]
- Do not count on cookies for protection. By the standard, a response that sets a cookie can still be cached.[^4]
- Be careful with rules that ignore your server's headers. On Cloudflare, a rule that makes a page eligible and overrides its cache lifetime strips the `Set-Cookie` header and caches the page.[^9]

The same thing happens in milder form with pages that vary by country, language, test group or consent choice. If the server picks the version, that choice must be part of the cache key.[^8] Otherwise the first visitor decides what everyone gets.

## Restore the visitor's address

Behind a CDN, your server's log shows the CDN's IP addresses. Cloudflare passes the real one in `CF-Connecting-IP`, and your web server must be told to use it. The header is not proof by itself, since anyone who reaches your server directly can send it.[^11] Make the server refuse traffic that did not come through your CDN account. Allowing only Cloudflare's IP ranges is not enough, because other Cloudflare customers share them. Cloudflare recommends Authenticated Origin Pulls with a client certificate for your own zone.[^11] Until the address is restored, rate limits, fraud checks and server-side analytics treat all your visitors as a few machines.

## Let the CDN cover for a broken server

`stale-if-error` lets a cache serve an expired copy while the origin is failing.[^10] CloudFront[^2] and Cloudflare support it. Cloudflare ignores it when the response also has `s-maxage`, as in the example above, or when Always Online is on.[^13] On Cloudflare, put both the lifetime and `stale-if-error` in `CDN-Cache-Control`, which takes over from `Cache-Control` in Cloudflare's decisions.[^6] An expired copy hides short outages, which is also why your [uptime check](doc:concepts/infrastructure/downtime-detection) should test one address that is never cached.
