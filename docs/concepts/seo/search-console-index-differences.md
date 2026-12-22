---
title: "Search Console index counts"
group: "Measuring"
order: 2
summary: "Why the number of indexed pages never equals your sitemap, a site: search or your CMS, and how to find out whether the missing pages matter."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
    quotes:
      - "The site: operator doesn't necessarily return all the URLs that are indexed under the prefix specified in the query."
  - url: https://developers.google.com/webmaster-tools/v1/sitemaps
    quotes:
      - "Deprecated; do not use."
      - "The number of URLs in the sitemap (of the content type)."
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    quotes:
      - "it clusters them together"
      - "indicating a canonical preference is a hint, not a rule"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "not every page that is crawled will necessarily be indexed"
      - "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed"
      - "If your site doesn't have a large number of pages that change rapidly, or if your pages seem to be crawled the same day that they are published, you don't need to read this guide."
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "for most sites, new pages will take several days minimum to be noticed"
      - "pages might not be shown in search results, even if crawled, if there isn't sufficient value or user demand for the content"
      - "either Google doesn't know about them, the content is blocked, your site has reached its maximum serving capacity, or you are out of crawl budget"
  - url: https://developers.google.com/webmaster-tools/limits
    quotes:
      - "Per-site quota (calls querying the same site): 2000 QPD 600 QPM"
  - url: https://developers.google.com/search/blog/2022/01/url-inspection-api
    quotes:
      - "\"coverageState\": \"Indexed, not submitted in sitemap\""
      - "checking if there are differences between user-declared and Google-selected canonicals"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting
    quotes:
      - "If a canonical URL is in a Search Console property that you don't own, you won't be able to see any of the traffic for your duplicate page."
      - "Google might hold pages in a duplicate cluster for up to two weeks"
  - url: https://seroundtable.com/google-page-indexing-report-delays-static-data-41769.html
    quotes:
      - "Jul 1st - Jul 10th (10 days)"
      - "Jun 13th - Jun 30th (18 days)"
      - "it leads to seeing the data grouped by weeks rather than by days"
  - url: https://developers.google.com/search/docs/fundamentals/how-search-works
    quotes:
      - "Search Console might tell you that a page is indexed, but you don't see it in search results."
---

These numbers are not meant to match. Your CMS counts pages, your sitemap lists the ones you asked for, and Google counts the ones it chose. What matters is whether a page you need is missing.

## Why each count differs

| Count | What it is |
|---|---|
| Sitemap | What you submitted, whether or not Google took it[^2] |
| Indexed, in Search Console | One address for each group of duplicates,[^3] including pages that were never in your sitemap[^7] |
| `site:` search | An incomplete list. Google says it does not necessarily return every indexed URL[^1] |

Do not use `site:` to count pages, and do not worry when its number jumps. To test a single page, use the URL Inspection tool.

The Sitemaps API still returns a field called `indexed`. Google marks it "Deprecated; do not use".[^2] A dashboard built on it shows a meaningless number.

## Reasons that look like faults

**Discovered – currently not indexed.** Google knows the address but has not fetched it. On most sites, new pages take several days at least to be noticed.[^5] When it affects a large part of a site, Google lists it as a sign that [crawl budget](doc:concepts/seo/crawlability-indexability) deserves attention.[^4] If your pages are normally crawled on the day they appear, crawl budget is not your problem.[^4]

**Crawled – currently not indexed.** Google read the page and left it out. Crawling never guarantees indexing,[^4] and Google gives too little value or demand as one reason a crawled page may not be shown.[^5] No word count fixes this. Improve the page, merge it with a similar one, or accept the result.

**Duplicate pages.** Google groups pages with the same main content and picks one to represent them. Your canonical tag is a hint, not an order.[^3] See [canonical tags](doc:concepts/seo/canonical-issues). Two things surprise people here:[^8]

- If the chosen address is on a site you do not own in Search Console, you cannot see any traffic for your copy.
- After you make the pages different, Google may still group them for up to two weeks.

## Find the pages that matter

1. Split your list of addresses by type: products, articles, categories. A single total hides which type is failing.
2. List the pages that earn money or leads and check those one by one.
3. For more than a handful, use the URL Inspection API. It returns the index status, and both your canonical and Google's, so you can list every page where the two differ.[^7]

The API allows 2,000 inspections a day and 600 a minute for each property.[^6] For a larger site, inspect a random sample of each type. A few hundred pages are enough to show which template has the problem.

## Read the trend with care

In mid-2026 the report was updated so irregularly that changes appeared in jumps of 10 to 18 days, according to Search Engine Roundtable.[^9] A cliff on one day may be weeks of small changes. Compare months, and read the report's date first. [Search Console errors](doc:concepts/seo/google-search-console-errors#check-the-date-before-you-check-the-site) has the details.

"Indexed" is also not the same as "visible". Google says an indexed page may still not show up in results, for example because its quality is low or it does not fit what people search for.[^10] For that, look at impressions in the Performance report.
