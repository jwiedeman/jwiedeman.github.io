---
title: "Indexing anomalies"
group: "Crawling and indexing"
order: 19
summary: "How to tell a real drop in indexed pages from a fault in Google's reporting, and how to narrow down a real one."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.seroundtable.com/google-search-console-page-indexing-report-delayed-41571.html
    quotes:
      - "It is stuck at June 11, 2026, for me, and has not been updated in 14 days."
      - "It is stuck again for two weeks"
      - "as you can see, the data is flat between each update"
  - url: https://www.seroundtable.com/google-confirmed-indexing-reporting-bug-from-yesterday-42051.html
    quotes:
      - "it was a reporting bug only and is now resolved"
      - "called it a \"short blip.\""
      - "Homepages of sites are showing up as \"Crawled, not indexed\" but are definitely indexed."
      - "pulled in the data from the Search Console API at a bad time"
      - "September 9, 2026"
  - url: https://www.seroundtable.com/google-search-console-indexing-report-missing-data-42073.html
    quotes:
      - "We don't back-fill indexing data."
  - url: https://status.search.google.com/summary
    quotes:
      - "This page provides status information on the services that are part of Google Search."
      - "History of incidents reported by product"
  - url: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
    quotes:
      - "a misplaced noindex tag, which would depend on Google crawling the page, meaning there would be a slower drop in traffic"
      - "The drop might be related to a change in the data processing or a logging error."
      - "If the drop only affects a group of pages, use the URL inspection tool"
  - url: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
    quotes:
      - "The site: operator doesn't necessarily return all the URLs that are indexed"
  - url: https://developers.google.com/webmaster-tools/limits
    quotes:
      - "Per-site quota (calls querying the same site): 2000 QPD 600 QPM"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "Could Google find and index the page."
      - "The URL of the page that Google selected as canonical."
      - "Last time this URL was crawled by Google using the primary crawler."
  - url: https://developers.google.com/crawling/docs/troubleshooting/dns-network-errors
    quotes:
      - "already indexed URLs that are unreachable will be removed from Google's index within days"
  - url: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
    quotes:
      - "Crawling can take anywhere from a few days to a few weeks."
---

When the count of indexed pages jumps or falls, first find out whether the index changed or only the report. In 2026 the report was wrong often enough that this check comes before any work on the site.

## Rule out a reporting fault

Search Engine Roundtable, a trade news site, recorded these problems with Search Console's Page indexing report in 2026:

- From June 11 it stopped updating for weeks, then stalled again in July. When it caught up, the days in between showed flat, repeated numbers.[^1]
- In September it briefly showed indexed pages, home pages among them, as "Crawled - currently not indexed". John Mueller of Google called it a "short blip".[^2]
- Three days later the June days vanished from the chart. Mueller thought the June delay the likely cause, and said Google does not fill in missing indexing data afterwards.[^3]

So a cliff or a flat stretch in the chart may be an artifact. Before you act:

1. Read the "last updated" date on the report.
2. Look at clicks and impressions for the pages said to be missing. Pages that still get impressions are indexed.
3. Inspect three or four of those pages in URL Inspection.
4. Check the [Google Search Status Dashboard](https://status.search.google.com/summary), which lists incidents in crawling, indexing, ranking and serving.[^4] Search Console's Data anomalies page covers reporting errors.[^5]

Do not use a `site:` search as a count. It does not return every indexed address.[^6]

## Read the shape of a real drop

| Shape | Likely cause |
|---|---|
| Whole site, within days | Server, DNS or firewall. Google removes unreachable pages within days[^9] |
| One folder or template, over weeks | A `noindex` or wrong canonical released with a template. Pages drop out one at a time, as Google recrawls them[^5] |
| Slow decline spread over old, thin pages | Google is choosing not to keep them. See [thin content](doc:concepts/seo/thin-content) |
| Sudden rise | A new filter, calendar or search page creating addresses, or a hack. See [index bloat](doc:concepts/seo/index-bloat) |
| Indexed count steady, traffic down | Not an indexing problem. Compare the date with the ranking updates on the dashboard |

The second row is the easiest to miss. The release that caused it may be weeks old by the time the chart bends, so go back through releases from before the drop, not the day of it.

## Track a fixed set of pages yourself

Your own record helps settle whether the index or the report changed. The URL Inspection API gives the state of one address per call. It allows 2,000 calls a day and 600 a minute for each site,[^7] so on a large site check a fixed sample from each template instead of everything.

Store these fields daily:[^8] `coverageState` (could Google find and index it), `googleCanonical`, `lastCrawlTime`, `indexingState` and `pageFetchState`. When a template's sample turns, compare `lastCrawlTime` with your release dates. That often identifies the change.

The API can be wrong together with the report. During the September fault, an SEO who pulled data at the wrong moment got the false status too.[^2] Run a surprising result again the next day before you raise an alarm.

## After the fix

Request indexing for a few key pages by hand, and submit a sitemap for the rest. Recrawling takes from a few days to a few weeks.[^10] If the count has not moved after a month, go back to the [stage that failed](doc:concepts/seo/crawlability-indexability#find-the-stage-that-failed): the first fix may have been for the wrong one.
