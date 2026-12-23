---
title: "Redirect chains"
group: "Crawling and indexing"
order: 16
summary: "How many redirects crawlers and browsers will follow, how to see a chain, and how to flatten it without breaking HSTS."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "By default, Google's crawlers follow up to 10 redirect hops."
      - "Google Inspection Tools doesn't follow redirects"
  - url: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    quotes:
      - "ideally no more than 3 and fewer than 5"
      - "Chaining redirects adds latency for users, and not all user agents and browsers support long redirect chains."
      - "Keep the redirects for as long as possible, generally at least 1 year."
  - url: https://fetch.spec.whatwg.org/
    quotes:
      - "If request's redirect count is 20, then return a network error."
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "A client SHOULD detect and intervene in cyclical redirections"
      - "A 301 response is heuristically cacheable"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "Avoid long redirect chains, which have a negative effect on crawling."
  - url: https://curl.se/docs/manpage.html
    quotes:
      - "Number of redirects that were followed in the request."
      - "The URL that was fetched last."
  - url: https://hstspreload.org/
    quotes:
      - "Redirect from HTTP to HTTPS on the same host, if you are listening on port 80."
      - "HSTS preloading is not recommended"
  - url: https://developers.google.com/search/docs/crawling-indexing/301-redirects
    quotes:
      - "Google Search interprets instant meta refresh redirects as permanent redirects"
      - "This means that if you set a JavaScript redirect, Google might never see it"
  - url: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
    quotes:
      - "Google follows at least five redirect hops as defined by RFC 1945 and then stops and treats it as a 404 for the robots.txt file"
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "crawlers check robots.txt at every redirect hop, so if a destination URL is blocked, the original URL is also considered blocked"
---

A redirect chain is an address that redirects to another that redirects again. A loop is a chain that comes back to an address it has already visited and never ends. One redirect is normal. Each extra one adds a round trip before the page starts to load, and another place to break.

## How many are too many

| Who follows | Limit |
|---|---|
| Google's crawlers | Up to 10 hops by default[^1] |
| Google, for robots.txt | At least five, then it counts as a 404[^9] |
| Browsers, under the Fetch standard | 20, then a network error[^3] |

Those are breaking points, not targets. Google advises going straight to the final address. Where that is impossible, it suggests ideally no more than three hops, and fewer than five.[^2] Long chains also have a negative effect on crawling.[^5] Google checks robots.txt at each hop,[^10] so one blocked address in the middle stops the chain.

## See the chain

Count the hops and print where they end:[^6]

```bash
curl -sL -o /dev/null -w "%{num_redirects} hops, %{http_code}, %{url_effective}\n" http://example.com/old
```

Print every step:

```bash
curl -sIL http://example.com/old | grep -iE '^(HTTP|location)'
```

curl does not run JavaScript or obey a meta refresh, so a chain that includes one ends early here. Check such pages in the browser's network panel with "Preserve log" switched on. Browsers may also cache a 301,[^4] so test in a private window or you may be looking at last month's rule.

Do not rely on URL Inspection to walk a chain: Google's inspection tools do not follow redirects.[^1]

## Why chains form

Nobody builds one on purpose. They pile up in layers:

- Each site move adds a rule on top of the last: `/a` to `/b` in 2022, `/b` to `/c` in 2025.
- Separate rules fix the protocol, the `www`, the trailing slash and the path, one redirect each.
- The CDN, the web server and the CMS each hold their own list and none knows about the others.

## Flatten it

1. Export the rules from every layer and list each old address with its final one.
2. Rewrite each rule to point to the final address. `/a` and `/b` both go to `/c`.
3. Put specific page redirects before general ones for host and slash, and write full `https://` targets, so that one rule does all the work.
4. Change links, canonical tags and the sitemap on your own site to the final addresses, so no redirect is needed there.
5. Run the count again over the full list of old addresses, not a sample.

Keep the old rules. Google's advice is to leave redirects in place as long as possible, generally at least a year.[^2] Flattening means changing the target, not deleting the first address.

In nginx, one block can fix protocol and host together for every HTTP request. `https://example.com` still needs a block of its own, with a certificate, that redirects to `www`.

```nginx
server {
    listen 80;
    server_name example.com www.example.com;
    return 301 https://www.example.com$request_uri;
}
```

## The one extra hop you may have to keep

The block above fails the requirements of the HSTS preload list, which wants HTTP redirected to HTTPS on the same host first. For a site that lives on `www`, that means `http://example.com` to `https://example.com` to `https://www.example.com`: two hops. The list's own maintainers no longer recommend preloading,[^7] so unless you are on it already, take the single hop. See [HSTS](doc:concepts/security/hsts-configuration).

## Loops

Clients are expected to detect a loop and stop;[^4] a browser shows "too many redirects". The usual cause is two layers that disagree. A common one is a CDN that connects to the server over HTTP while the server redirects every HTTP request to HTTPS. Set the CDN to connect over HTTPS. Another is one rule that adds a trailing slash and one that removes it.

## Redirects that are not HTTP

An instant meta refresh counts as a permanent redirect for Google. A JavaScript redirect may never be seen, if rendering fails.[^8] Both also load a page before moving on, so replace them with server redirects when you flatten the chain.
