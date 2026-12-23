---
title: "Crawlability and indexability"
group: "Crawling and indexing"
order: 1
summary: "The stages a page passes before it can appear in Google, how to tell which one stopped it, and which control acts on which stage."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/fundamentals/how-search-works
    quotes:
      - "Google Search works in three stages, and not all pages make it through each stage"
      - "Google doesn't guarantee that it will crawl, index, or serve your page"
      - "other pages may not be accessible without logging in to the site"
      - "Other pages are discovered when Google extracts a link from a known page to a new page"
      - "The quality of the content on page is low"
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "the page or resource must not be blocked by a robots.txt file"
      - "Google will drop that page entirely from Google Search results"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots/intro
    quotes:
      - "it is not a mechanism for keeping a web page out of Google"
      - "the search result won't have a description"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    quotes:
      - "indicating a canonical preference is a hint, not a rule"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "Google doesn't index URLs that return a 4xx status code"
      - "The crawling frequency gradually decreases."
  - url: https://developers.google.com/search/docs/crawling-indexing/remove-information
    quotes:
      - "Requests made in the Removals tool last for about 6 months"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "Large sites (1 million+ unique pages) with content that changes moderately often (once a week)"
      - "Medium or larger sites (10,000+ unique pages) with very rapidly changing content (daily)"
      - "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed"
      - "The numbers given here are a rough estimate"
      - "the set of URLs that Google can and wants to crawl"
      - "wasting crawling time"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "Whether or not the page is blocked to Google by a robots.txt rule."
      - "Whether or not the page blocks indexing through a noindex rule."
      - "Whether or not Google could retrieve the page from your server."
      - "The URL of the page that Google selected as canonical."
      - "Last time this URL was crawled by Google using the primary crawler. Absent if the URL was never crawled successfully."
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "if there isn't sufficient value or user demand for the content"
---

A page is crawlable when a search engine can find its address and download it. It is indexable when nothing on it, or about it, stops the engine from storing it as a page of its own. Google describes three stages, crawling, indexing and serving, and promises none of them, even for a page that breaks no rule.[^1]

## Find the stage that failed

Inspect the address with the URL Inspection tool in Search Console and work down this list. The fields are named as in its API.[^8]

| Check | Field | If it fails |
|---|---|---|
| Has Google ever fetched it? | `lastCrawlTime` is absent if it never succeeded | Google may not know the address. It finds pages through links from pages it knows and through sitemaps.[^1] Look for an [orphan page](doc:concepts/seo/orphan-pages) |
| May it fetch it? | `robotsTxtState` | A [robots.txt](doc:concepts/seo/robots-txt) rule blocks it |
| Did the server deliver it? | `pageFetchState` | See [crawl errors](doc:concepts/seo/crawl-errors). A page behind a login fails here too |
| May it be indexed? | `indexingState` | A `noindex` in the page or in its headers |
| Is it the chosen version? | `googleCanonical` differs from `userCanonical` | Google treats it as a duplicate. See [canonical tags](doc:concepts/seo/canonical-issues) |

If every check passes and the page is still missing, there may be no technical fault. Google lists low content quality among the common indexing problems,[^1] and says a crawled page may stay out of results if it lacks sufficient value or demand.[^9] Fixing tags will not change that.

## Choose the control for the stage

Most mistakes come from using a crawling control to do an indexing job.

| Control | Stops crawling | Keeps the page out of results |
|---|---|---|
| `Disallow` in robots.txt | Yes | No. The address can still be listed, without a description[^3] |
| `noindex` | No | Yes, once Google has crawled the page and seen it[^2] |
| `rel="canonical"` | No | Not reliably. It is a hint[^4] |
| 404 or 410 | No, but visits become rarer | Yes. Pages that return them are dropped[^5] |
| Removals tool | No | For about six months[^6] |

Do not combine the first two. If robots.txt blocks the page, the crawler never sees the `noindex`, and the address can stay in results.[^2] To take pages out and then save the crawling, add `noindex`, wait until they are gone, and only then block them. After that the `noindex` is out of sight again, so an address that other sites link to may come back without a description.[^3]

## Crawl budget is a problem for large sites

Crawl budget is the set of addresses Google can and wants to crawl on a host. Google's guide to it is written for sites with over a million pages that change weekly, or over 10,000 that change daily, and calls those figures rough estimates. It adds one group of any size: sites where Search Console lists a large share of the addresses as "Discovered - currently not indexed".[^7] Any other site with pages missing from the index should look at the table above first.

Where crawl budget does matter, `noindex` does not save budget, because Google still has to request the page to read it.[^7] [Index bloat](doc:concepts/seo/index-bloat) covers which pages to remove and how.
