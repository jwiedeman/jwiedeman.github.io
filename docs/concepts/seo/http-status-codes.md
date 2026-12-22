---
title: "HTTP status codes"
group: "Crawling and indexing"
order: 15
summary: "What Google does with each status code, which pairs are interchangeable, and which code to send in common situations."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "For Google Search, an HTTP 2xx (success) status code doesn't guarantee indexing."
      - "Google systems use the redirect as a strong signal that the redirect target should be processed"
      - "weak signal that the redirect target should be processed"
      - "Equivalent to 302."
      - "Equivalent to 301."
      - "All 4xx errors, except 429, are treated the same"
      - "the indexing pipeline removes the URL from the index if it was previously indexed"
      - "it's considered a server error"
      - "Any content Google receives from URLs that return a 4xx status code is ignored"
      - "Any content Google receives from URLs that return a 5xx status code is ignored"
      - "but eventually dropped"
      - "Once the server starts responding with a 2xx status code, Google gradually increases the crawl rate for the site."
      - "an empty page or an error message, Search Console will show a soft 404 error"
      - "the status code has no effect on indexing"
      - "Google wasn't able to receive any content"
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "a user agent MAY change the request method from POST to GET for the subsequent request"
      - "the user agent MUST NOT change the request method if it performs an automatic redirection to that URI"
      - "this condition is likely to be permanent"
      - "If this behavior is undesired, the 308 (Permanent Redirect) status code can be used instead."
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "Returning a 410 status code generally leads to less frequent crawling (for indexing, Google treats 404 and 410 status codes the same)"
      - "Redirecting nonexistent URLs to an unrelated page (such as your home page)"
      - "Google treats these as soft 404 errors"
      - "returning 503 or 429 for more than 2 days will cause Google to drop those URLs from the index"
  - url: https://developers.google.com/search/blog/2023/02/dont-404-my-yum
    quotes:
      - "All 4xx HTTP status codes (again, except 429) will cause your content to be removed from Google Search."
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate
    quotes:
      - "you can also include a Retry-After HTTP header"
      - "encounters a significant number of URLs with 500, 503, or 429 HTTP response status codes"
      - "It reduces your site's crawl rate across the whole hostname"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "If a page hasn't changed since Google last crawled it, returning a 304 code tells Google to reuse the cached version"
---

The status code is read before the page. Google ignores the content of any address that answers with a 4xx or 5xx, however good the page looks in a browser. It treats many codes as the same, so the choice between families matters more than the exact number.[^1]

## What Google does with each

| Code | Effect in Google Search[^1] |
|---|---|
| 200 | The content may be indexed. No guarantee |
| 204 | No content received, so nothing to index |
| 301, 308 | Follows. Strong signal that the target should replace the old address |
| 302, 307 | Follows. Weak signal for the target |
| 304 | Content unchanged since the last visit. No effect on indexing |
| 400, 401, 403, 404, 410 and other 4xx except 429 | Treated as "does not exist". Removed from the index if it was there |
| 429 | Counted as a server error, not a 4xx |
| 500, 502, 503 | Crawling slows. Indexed pages are kept for a time, then dropped |

## Pairs people ask about

**301 or 308, 302 or 307.** The same to Google.[^1] They differ for forms and APIs: a browser may turn a POST into a GET after a 301 or 302, but not after a 307, and 308 is the version of 301 that keeps the method.[^2] Use 308 or 307 when an address that receives submitted data moves.

**404 or 410.** The same for indexing. A 410 generally leads Google to check back less often.[^3] It also tells other clients that the removal is likely to be permanent.[^2] Worth it if your system can send it easily, not worth a project.

**403 or 429 for limiting bots.** Not the same at all. A 403 makes Google remove the pages; a 429 makes it slow down.[^4] Check what your CDN or firewall sends when it throttles.

## Which code to send

| Situation | Send |
|---|---|
| Page moved for good | 301 or 308 to the new address, in [one step](doc:concepts/seo/redirect-chains) |
| Page removed, close replacement exists | 301 to the replacement |
| Page removed, no replacement | 404 or 410. Not a redirect to the home page, which Google treats as a soft 404[^3] |
| Planned maintenance | 503 for every page, with a `Retry-After` header[^5] |
| Page not changed since the last visit | 304 with no body, which saves transfer[^6] |

Keep maintenance short. After more than two days of 503 or 429, Google drops the addresses.[^3] And do not serve the "back soon" page with a 200, since Google may index it in place of the real one.

A significant number of 503s slows crawling of the whole host, not only the pages that send them,[^5] and the rate recovers gradually after the errors stop.[^1]

## Soft 404s

A soft 404 is a page that says "not found", or says nothing, while returning 200. Google detects many and reports them in Search Console.[^1] Common sources are empty search and category pages, product pages for deleted items, and single-page apps whose server answers 200 for every path. For the last, [JavaScript and search](doc:concepts/seo/javascript-seo) covers the options.

## Check what is really sent

```bash
curl -sI https://www.example.com/old-page
```

This asks for headers only, and a few servers answer such requests differently. If the result looks odd, repeat it with a normal request: `curl -s -o /dev/null -w "%{http_code}\n" <address>`. robots.txt has [rules of its own](doc:concepts/seo/robots-txt#when-the-file-fails-to-load) for these codes.
