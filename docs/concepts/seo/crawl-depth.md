---
title: "Crawl depth"
group: "Crawling and indexing"
order: 13
summary: "What clicks from the home page tell Google, why the three-click rule is not a rule, and how to bring buried pages closer."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.searchenginejournal.com/google-click-depth-matters-seo-url-structure/250207/
    quotes:
      - "June 9, 2018"
      - "What does matter for us a little bit is how easy it is to actually find the content."
      - "that makes it a lot harder for us to understand that these stores are actually pretty important"
      - "we don't count slashes in the URLs"
      - "we should be giving them a little bit of weight in the search results as well"
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "Every page you care about should have a link from at least one other page on your site."
      - "There's no magical ideal number of links a given page should contain."
      - "Google can only crawl your link if it's an <a> HTML element"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "Google's crawlers don't \"click\" buttons"
      - "consider linking from all individual pages in a collection back to the first page"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "URLs that are more popular on the Internet tend to be crawled more often"
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "Google only indexes the mobile version of pages, and limiting the links shown there can slow down discovery of new pages"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "URLs that link to the inspected URL, directly and indirectly."
---

Crawl depth, or click depth, is the smallest number of links between the home page and a page. It matters because Google reads a short path from the home page as a sign that a page is important.[^1]

## What Google has said

The clearest statement is an answer John Mueller of Google gave in a video session, quoted by the trade site Search Engine Journal in June 2018. If a page is several clicks from a strong home page, it is harder for Google to tell that the page is important. If it is one click away, Google may give it "a little bit of weight".[^1]

He also said that Google does not count slashes in the address.[^1] `/a/b/c/shoes` linked from the home page has a depth of one. Shortening addresses does nothing for depth, and costs you [redirects](doc:concepts/seo/redirect-chains).

"Every page within three clicks" is a rule of thumb from the SEO trade. None of the Google pages cited here contain it. What Google does say is that every page you care about should have a link from at least one other page, and that there is no ideal number of links on a page.[^2] A site with 200,000 products cannot put them all three clicks away, and one with 40 pages has no excuse for five.

## Measure it

Run a crawler that starts at the home page and reports depth for each address. Set it up to match what Google sees:

- Count only real links, `<a>` elements with an `href`.[^2] A "load more" button without one leads nowhere, because Google does not click buttons.[^3]
- Crawl as a phone. Google indexes the mobile version, and a menu with fewer links there slows discovery.[^5]
- Load your sitemap into the crawler too. Addresses in the sitemap that the crawl never reaches are [orphan pages](doc:concepts/seo/orphan-pages), a worse problem than depth.

Then sort by business value, not by depth. A page that earns money at depth six needs work. A 2014 press release at depth six is where it belongs.

For a single page, the URL Inspection API returns `referringUrls`, addresses that link to it directly or indirectly,[^6] which shows some of the routes Google knows.

## Bring a page closer

- **Link to it from a page that is already shallow.** A "popular" or "new" block on the home page or a category page cuts the depth of whatever it lists to one or two.
- **Split big categories.** Ten subcategories of 50 products beat one category with 25 pages of results.
- **Shorten the walk through [pagination](doc:concepts/seo/pagination-seo).** With only a "next" link, page 20 is 19 clicks beyond page 1. Number links that jump ahead (1, 2, 3, 10, 20) reduce that, and linking each page back to the first helps show where the list starts.[^3]
- **Link related pages to each other.** This helps pages deep in an archive that no menu will ever list. See [internal links](doc:concepts/seo/internal-linking).

Do not answer depth with a menu that lists everything. If all pages are linked from everywhere, the links no longer say which ones matter.

## When depth is not the cause

How often Google returns to a page also depends on how popular the address is on the web as a whole.[^4] A deep page with links from other sites can do well, and a shallow page nobody wants can stay out of the index. If a page is one click from home and still not indexed, look at the [other stages](doc:concepts/seo/crawlability-indexability#find-the-stage-that-failed).
