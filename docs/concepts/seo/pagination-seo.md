---
title: "Pagination"
group: "Crawling and indexing"
order: 9
summary: "How to link, address and canonicalize page 2 and beyond, now that Google ignores rel=next and rel=prev."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "include links from each page to the following page using <a href> tags."
      - "consider linking from all individual pages in a collection back to the first page"
      - "use the same titles and descriptions for all pages in the sequence."
      - "paginated sequence are treated as separate pages by Google."
      - "Don't use the first page of a paginated sequence as the canonical page."
      - "Google ignores fragment identifiers."
      - "Google no longer uses these tags, although these links may still be used"
      - "To avoid indexing variations of the same list of results, block unwanted URLs from being indexed with the"
      - "Google's crawlers don't \"click\" buttons"
      - "Google Merchant Center feed"
  - url: https://developers.google.com/crawling/docs/faceted-navigation
    quotes:
      - "nonexistent pagination URLs"
---

Google treats each page in a numbered series as a separate page.[^1] Its links are often the only path to older products and posts. So each one needs its own address, a plain link to the next one, and a canonical tag that points to itself.

## Mark up page 3

```html
<link rel="canonical" href="https://example.com/shoes?page=3">

<nav aria-label="Pagination">
  <a href="/shoes">1</a>
  <a href="/shoes?page=2">2</a>
  <a href="/shoes?page=3" aria-current="page">3</a>
  <a href="/shoes?page=4">4</a>
</nav>
```

Google's rules behind this:[^1]

- **Link every page to the next with `<a href>`.** Crawlers do not click buttons.
- **Do not point the canonical tag at page 1.** Page 3 lists different items, so it is not a copy of page 1.
- **Link back to page 1 from every page.** It hints that page 1 is the better landing page.
- **Do not put the page number after a `#`.** Google ignores that part and may think it already has the page.
- **Titles may repeat.** The series is an exception to the usual advice on unique titles, so "Page 3" in the title is optional.

Link page 1 by its plain address. If `/shoes` and `/shoes?page=1` both work, give both the canonical `/shoes`.

## rel="next" and rel="prev"

Google used these tags in the past and no longer does. It says other search engines may still use them.[^1] They do no harm, but an audit tool that reports them missing has not found a Google problem.

## Page numbers past the end

Return a 404 status for a page that does not exist, such as `?page=999` in a series of 12.[^2] Some systems answer with an empty list and a 200 status instead. A "next" link that never stops then becomes an endless trail for crawlers.

## Long series

With only a "next" link, an item on page 40 is 39 clicks from page 1. Links that jump ahead (1, 2, 3, 10, 20, 40) shorten that, and so do subcategories. [Crawl depth](doc:concepts/seo/crawl-depth) covers why it matters. For a shop, Google also suggests a [sitemap](doc:concepts/seo/sitemap-issues) or a Merchant Center feed to help it find all products.[^1]

A "view all" page is an alternative for short lists. If you offer one alongside the series, decide which should rank and link to that one.

## Sort orders and filters

`?order=price` shows the same items again. Google advises keeping such variants out with `noindex` or a robots.txt rule.[^1] The choice between them is in [faceted navigation](doc:concepts/seo/faceted-navigation-seo). Lists that grow as the visitor scrolls or clicks "Load more" need the same numbered pages underneath, plus some extra care: see [infinite scroll](doc:concepts/seo/infinite-scroll-seo).
