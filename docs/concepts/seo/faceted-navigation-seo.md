---
title: "Faceted navigation"
group: "Crawling and indexing"
order: 11
terms: ["faceted navigation"]
summary: "How to stop category filters from creating endless addresses for crawlers, and how to keep the few filtered pages worth ranking."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/blog/2024/12/crawling-december-faceted-nav
    quotes:
      - "faceted navigation is by far the most common source of overcrawl issues site owners"
  - url: https://developers.google.com/crawling/docs/faceted-navigation
    quotes:
      - "if crawling is spent"
      - "on useless URLs, the crawlers have less time to spend on new, useful URLs."
      - "there's no good reason to allow crawling of filtered items"
      - "disallow: /*?*color="
      - "If your filtering mechanism is based on URL fragments, it will have no impact on crawling"
      - "may, over time, decrease the crawl volume of non-canonical versions of those URLs"
      - "these methods are generally less effective in the long term than the"
      - "every anchor pointing to a specific URL must have"
      - "Use the industry standard URL parameter separator '&'."
      - "ensure that the logical order of the filters always stays the same and that no duplicate filters"
      - "Return an HTTP 404 status code when a filter combination doesn't return"
      - "don't redirect to a common \"not found\" error page"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "Don't use noindex, as Google will still request, but then drop the"
      - "Blocked URLs, however, will stay part of your"
      - "crawl queue much longer"
      - "Sites with a large portion of their total URLs classified by Search Console as"
      - "Discovered - currently not indexed"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
    quotes:
      - "If a page is disallowed from crawling through the robots.txt file, then any"
      - "information about indexing or serving rules will not be found and will therefore be"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots/intro
    quotes:
      - "find and index a disallowed URL if it is linked from other places on the web."
  - url: https://www.rfc-editor.org/rfc/rfc9309
    quotes:
      - "If no matching group exists, crawlers MUST obey the group"
  - url: https://developers.google.com/search/blog/2022/03/url-parameters-tool-deprecated
    quotes:
      - "we're deprecating the URL"
      - "Parameters tool in 1 month."
---

Filters for color, size or price usually put each choice in the address, so a single category page can produce thousands of them. Google calls this by far the most common cause of overcrawling that site owners report.[^1] The cost is server load, and less crawler time for new pages.[^2]

Decide first: does anyone search for the filtered page? "Red running shoes" may deserve a page. "Size 9, under $80, sorted by newest" does not. Block the second kind, and build the first kind on purpose.

## Choose a method

| Method | What it does | Weakness |
|---|---|---|
| `Disallow` in robots.txt | Stops the crawling[^2] | A blocked address can still be indexed, without its content, if it is linked from elsewhere[^5] |
| Filters after a `#` | No effect on crawling, because nothing new is created to crawl[^2] | Filtered pages cannot rank, and the filter must run in the browser |
| `rel="canonical"` to the unfiltered page | May reduce crawling over time[^2] | Slower and weaker than the two above[^2] |
| `nofollow` on filter links | May help[^2] | Only works if every link to that address has it[^2] |
| `noindex` | Keeps the page out of results[^3] | Google still has to request the page to see it, so it saves no crawling[^3] |

Google's own recommendation for filters you do not need in search is one of the first two.[^2]

Do not stack them. A crawler that is blocked by robots.txt never opens the page, so it cannot see a `noindex` there,[^4] and it cannot see a canonical tag for the same reason. If filtered pages are already in the index and must go, leave them crawlable with `noindex` until they have dropped out, then block them.

## Write the robots.txt rule

Google's example blocks a parameter wherever it appears in the query string:[^2]

```text
user-agent: *
disallow: /*?*color=
disallow: /*?*size=
```

Two traps:

- Google's version is addressed to `Googlebot`. A crawler falls back to the `*` group only if no group names it.[^6] If your file has only a `*` group, adding a `Googlebot` group means Googlebot stops obeying your other rules.
- The pattern matches text, not parameter names. `color=` also matches `bgcolor=`. Test the rules against real addresses from your server log.

## Pages you want indexed

Give a valuable combination a fixed address such as `/shoes/running/red/`, link to it from the category page, and write a title for it. Make sure your robots.txt rules do not match it.

If filters must stay crawlable, Google asks for the following:[^2]

- Separate parameters with `&`. Commas, semicolons and brackets are hard for crawlers to read as separators.
- If filters are part of the path, keep them in one fixed order and allow no duplicates. Otherwise `/red/large/` and `/large/red/` are two pages.
- Return a 404 status for combinations with no results, for nonsense combinations and for page numbers that do not exist. Do not redirect them to a shared error page.

## Find out if you have the problem

Count Googlebot's requests in your server log by address, with and without a `?`. If most of them go to parameters, you have it. A large share of addresses under "Discovered - currently not indexed" in Search Console is one of the cases Google wrote its crawl budget guide for.[^3]

Blocking does not empty the queue at once: blocked addresses stay in Google's crawl queue much longer than ones that return a 404.[^3] Guides that send you to the URL Parameters tool in Search Console are out of date. Google announced its removal in March 2022.[^7]

Sort orders and page numbers raise related questions. See [pagination](doc:concepts/seo/pagination-seo).
