---
title: "Index bloat"
group: "Crawling and indexing"
order: 12
summary: "When surplus pages in a search index are worth removing, how to find them, and which removal method fits each kind."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "If many of these URLs are duplicates, or you don't want them crawled for some other reason"
      - "This is the factor that you can positively control the most."
      - "Don't use noindex, as Google will still request, but then drop the page"
      - "Blocked URLs, however, will stay part of your crawl queue much longer"
      - "won't shift this newly available crawl budget to other pages unless Google is already hitting your site's crawl capacity limit"
  - url: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
    quotes:
      - "The site: operator doesn't necessarily return all the URLs that are indexed"
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "Exposing many URLs on your site that you don't want crawled by Search can negatively affect a site's crawling and indexing."
      - "Infinite spaces and proxies"
      - "Hacked pages: Be sure to check"
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "it may take months for Googlebot to revisit a page"
      - "the page or resource must not be blocked by a robots.txt file"
  - url: https://developers.google.com/search/docs/crawling-indexing/remove-information
    quotes:
      - "remove a page hosted on your site from Google's search results within a day"
      - "Requests made in the Removals tool last for about 6 months"
  - url: https://developers.google.com/crawling/docs/faceted-navigation
    quotes:
      - "Return an HTTP 404 status code when a filter combination doesn't return results."
      - "crawlers will typically access a very large number of faceted navigation URLs"
      - "Use robots.txt to disallow crawling of faceted navigation URLs."
  - url: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
    quotes:
      - "Header set X-Robots-Tag \"noindex, nofollow\""
---

Index bloat is an SEO trade term, not one Google uses in the documentation cited here. It means a search engine holds many pages from your site that nobody should land on: filter combinations, internal search results, empty tag pages, test pages. Google does say that exposing many unwanted addresses can harm a site's crawling and indexing.[^3] It gives no ratio or score, so treat any "bloat rate" as a tool's own invention.

## Decide whether it is worth fixing

It matters when Google spends its visits on junk while new or updated pages wait. The number of addresses Google believes you have is the part of crawl budget you control most.[^1] On a small site whose new pages are indexed promptly, a few hundred stray tag pages are untidy and little more. [Crawl budget](doc:concepts/seo/crawlability-indexability#crawl-budget-is-a-problem-for-large-sites) has the sizes at which Google thinks it matters.

## Find the surplus

1. Count the pages you want in search. A clean [sitemap](doc:concepts/seo/sitemap-issues) is that list.
2. Compare it with the indexed pages in Search Console's Page indexing report. Do not count with a `site:` search, which does not return every indexed address.[^2]
3. Group the addresses that are not in the sitemap by folder and parameter. The cause is usually a few templates, not thousands of separate decisions.
4. Check the server log for the same patterns, to see what crawlers actually request.

If the surplus is pages you never made, in another language or selling something, suspect a hack and check the Security Issues report.[^3]

## Pick the removal method

| Kind of page | Method |
|---|---|
| Gone, or never had content | Return 404 or 410. Do the same for filter combinations with no results[^6] |
| Useful to visitors, not to searchers (internal search, thank-you pages) | `noindex`, still crawlable[^4] |
| A copy of another page | [Canonical tag or redirect](doc:concepts/seo/duplicate-content) |
| Endless combinations that are not indexed yet | `Disallow` in [robots.txt](doc:concepts/seo/robots-txt)[^6] |
| Must disappear today | The Removals tool, usually within a day. It lasts about six months, so add a permanent method too[^5] |

`noindex` can be sent as a header, which suits non-HTML files. In Apache, with `mod_headers` enabled:[^7]

```apache
<Files ~ "\.pdf$">
  Header set X-Robots-Tag "noindex, nofollow"
</Files>
```

## Order matters

Blocking pages in robots.txt that are already indexed freezes the problem. Google can no longer see a `noindex` or a 404 on them, and blocked addresses stay in its queue much longer than ones that return 404.[^1] Remove first, block later.

`noindex` does not save crawling either, since Google must fetch the page to see it.[^1] It cleans the index; 404s and robots.txt cut the requests. And cutting requests does not move Google's attention to your better pages unless it was already crawling as fast as your server allows.[^1]

Expect a slow decline. Google may take months to revisit an unimportant page,[^4] and these are unimportant pages by definition. Judge the result by whether new pages are picked up sooner, not by the falling count.

## Stop it coming back

Fix the template. Link filters and sort orders in a way crawlers do not follow into [endless combinations](doc:concepts/seo/faceted-navigation-seo), give empty listings a 404, and create a tag page only when there is something to put on it.
