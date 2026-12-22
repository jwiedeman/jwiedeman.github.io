---
title: "Search Console errors"
group: "Measuring"
order: 1
summary: "Which entries in Search Console's Page indexing report need work, which are normal, and what Google does with the page in each case."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/http-network-errors
    quotes:
      - "already indexed URLs are preserved in the index, but eventually dropped"
      - "The decrease in crawl rate is proportionate to the number of individual URLs that are returning a server error."
      - "URLs that are already indexed and return a 4xx status code are removed from the index"
      - "All 4xx errors, except 429, are treated the same"
      - "Googlebot generally follows 10 redirect hops when crawling for general web content"
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "In most cases, 404 errors are a normal part of how the web works"
      - "for URLs that never existed on your site, such as mistyped links or URL-like strings"
      - "Don't redirect removed pages to your home page or serve placeholder content"
      - "it didn't load properly for Googlebot, it was missing critical resources, or it displayed a prominent error message during rendering"
      - "if a destination URL is blocked, the original URL is also considered blocked, and reported as such in Search Console"
      - "The report shows when Google encountered availability issues on your site."
      - "If a removed URL is still listed in a sitemap, remove it"
      - "An empty internal search result page."
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "the crawler will never see the noindex rule, and the page can still appear in search results"
  - url: https://developers.google.com/search/blog/2022/06/search-console-item-classification
    quotes:
      - "Users have told us that they are confused by the \"warning\" status"
      - "this is only a reporting change in Search Console"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "Blocked due to unauthorized request (401)."
      - "Blocked due to access forbidden (403)."
      - "Last time this URL was crawled by Google using the primary crawler."
  - url: https://www.seroundtable.com/google-search-console-page-indexing-report-delayed-41571.html
    quotes:
      - "It is stuck at June 11, 2026, for me, and has not been updated in 14 days."
      - "Google updated the metrics through July 23rd"
  - url: https://seroundtable.com/google-downplays-importance-of-fresh-index-reporting-42381.html
    quotes:
      - "The last update was on October 16th"
      - "this is why we put dates in there"
      - "Indexing doesn't change quickly, and when it does, you see that reflected in the performance reports first."
  - url: https://developers.google.com/search/docs/monitor-debug/search-console-start
    quotes:
      - "gives you an overview of all the pages Google indexed or tried to index in your website"
      - "If new issues are found by Google on your site, you'll receive an email from Search Console alerting you."
---

The Page indexing report covers the pages Google indexed or tried to index,[^8] and sorts the ones it left out by reason. Being left out is often correct. The question for each reason is whether it names pages you wanted in search.

Guides that speak of a "warning" status describe an older layout. Google announced in June 2022 that it was dropping the warning status because it confused people. Only the labels changed, not how pages are indexed.[^4]

## What each reason means

| Reason | What Google does | What to do |
|---|---|---|
| Server error (5xx) | Slows crawling in proportion to the number of failing addresses. Keeps indexed pages for a while, then drops them[^1] | Fix first |
| Not found (404) | Removes the page from the index[^1] | Nothing, if the page is meant to be gone |
| Soft 404 | Keeps a page that looks empty or like an error out of search, although it answers 200[^2] | See below |
| Redirect error | Gives up. Googlebot generally follows 10 hops[^1] | Point every old address straight at the final one |
| Blocked by robots.txt | Does not read the page[^3] | Unblock it, or leave it if you meant it |
| Unauthorized (401) or forbidden (403) | Treats it like a 404: the page leaves the index[^1] | Check that a firewall or login is not stopping Googlebot |

The status codes themselves are explained under [HTTP status codes](doc:concepts/seo/http-status-codes). Pages that were read but not chosen are covered under [index counts](doc:concepts/seo/search-console-index-differences).

## 404s you can ignore

Google calls most 404s a normal part of the web. The list even includes addresses that never existed, made from mistyped links or text that looked like a URL.[^2] You do not owe each one a redirect.

Act when the page was removed by mistake, when it moved, or when your own [sitemap](doc:concepts/seo/sitemap-issues) still lists it. Do not send every missing page to the home page: Google treats that as a soft 404.[^2]

## Soft 404 on a page that works

If a good page gets this label, Googlebot probably saw something other than what you see. It may have failed to load, lacked key files, or shown an error message while rendering.[^2] Open the address in the URL Inspection tool and look at the rendered page, not the source.

Empty search result pages are another cause.[^2] A page that says "0 results" can look like an error page.

## "Blocked by robots.txt" on a page you never blocked

Google checks robots.txt at every step of a redirect. If the final address is blocked, the first one is reported as blocked too, even if your own rules allow it.[^2] Follow the redirect and look at the robots.txt of the last site in the chain.

The opposite mistake is also common. A page that is blocked in robots.txt and carries `noindex` can stay in search, because Google never reads the `noindex`.[^3] To remove it, allow crawling.

## Check the date before you check the site

The report can lag by weeks. The trade site Search Engine Roundtable logged it stuck at 11 June 2026 for more than two weeks, and stuck again in July.[^6] A site owner reported another freeze from 16 October. Google's John Mueller replied that indexing changes slowly, and that real changes show in the performance reports first.[^7] [Indexing anomalies](doc:concepts/seo/google-indexing-anomalies) lists other faults in this report.

So when the report looks bad, or does not improve after a fix:

1. Read the date on the report.[^7]
2. Inspect one affected address. The result shows when Google last crawled it.[^5] If that was before your fix, wait.
3. Open the Crawl stats report, which shows when Google had trouble reaching the site.[^2]
4. Check whether clicks to those pages actually fell.

Search Console emails you when it finds new issues.[^8] Make sure they reach someone who can fix the site.
