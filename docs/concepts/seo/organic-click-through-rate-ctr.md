---
title: "Click-through rate"
group: "Measuring"
order: 3
summary: "Clicks divided by impressions in Search Console: why the average misleads, which past dates are distorted, and how to find results that people see and skip."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
    quotes:
      - "The click count divided by the impression count."
  - url: https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
    quotes:
      - "This data is included in the overall performance report"
      - "As of August 31, 2026, we've rolled out these insights to all websites worldwide."
      - "Impressions: How often URLs from your site appeared in generative AI features in Search and Discover."
  - url: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
    quotes:
      - "\"generativeAi\": Performance in generative AI features only."
      - "Not returned when type is \"discover\" or \"googleNews\", or when scope is \"generativeAi\"."
      - "Data is available starting May 18, 2026."
  - url: https://www.seroundtable.com/google-search-console-fix-data-logging-issue-41260.html
    quotes:
      - "Only impressions and related metrics - CTR and average position - were affected"
      - "from May 13, 2025 until April 27, 2026"
  - url: https://developers.google.com/search/docs/monitor-debug/bubble-chart-analysis
    quotes:
      - "Looking at the average, median, or a certain percentile can call attention to deviations from the pattern."
      - "Your competitors may have structured data markup and are showing up with rich results"
      - "People may have already found the information they needed, for example your company's opening hours, address, or phone number."
      - "for a query that users are not interested in relation to your site"
  - url: https://developers.google.com/search/docs/appearance/title-link
    quotes:
      - "Google's generation of title links on the Google Search results page is completely automated"
      - "which may take a few days to a few weeks"
      - "link is truncated in Google Search results as needed, typically to fit the device width"
  - url: https://developers.google.com/search/docs/appearance/snippet
    quotes:
      - "Google Search might show different snippets for different searches"
      - "Snippets are primarily created from the page content itself."
  - url: https://developers.google.com/search/blog/2025/11/search-console-branded-filter
    quotes:
      - "result in higher click-through rates"
  - url: https://www.seroundtable.com/google-search-console-data-num-block-40143.html
    quotes:
      - "Google dropped the num parameter to see more search results on a page"
      - "87.7% of those properties / sites experienced drops in impressions"
---

Click-through rate (CTR) is clicks divided by impressions.[^1] It answers one useful question: when people see this result for this query, do they choose it? Averaged over a page or a site, it mostly tells you which queries you happened to appear for.

## Why the average misleads

- **New rankings lower it.** When a page starts to appear for more queries, far down the results, it gains impressions and few clicks. CTR falls while traffic grows.
- **Brand searches raise it.** Queries for your name get more clicks per impression.[^8] [Separate them](doc:concepts/seo/brand-vs-nonbrand-traffic) first.
- **AI answers count.** Impressions in AI Overviews and AI Mode are part of the overall Performance report.[^2] A link inside an answer may be seen and not needed.

To see the last effect, open the Search Generative AI performance report, available to all sites since 31 August 2026. It shows impressions, pages, countries and devices.[^2] When it was announced it listed no clicks, so you cannot work out a CTR for AI features from it. In the API, the same data is `scope: "generativeAi"`, from 18 May 2026 onward and without a position.[^3]

## Dates you cannot compare

Google confirmed a logging error that distorted impressions, and so CTR and average position, from 13 May 2025 to 27 April 2026.[^4] The end of the `num=100` parameter in September 2025 also changed impressions on many sites.[^9] If CTR moves around those dates, look at clicks before you credit a new title. [Ranking drops](doc:concepts/seo/historical-ranking-fluctuations#1-is-it-the-report) lists the incidents.

## Find results that people skip

Published tables of "average CTR by position" mix brands, countries and page layouts. Your own site is the better yardstick:

1. In the Performance report, turn on clicks, impressions, CTR and position. Exclude your brand.
2. Pick one country and one device, because the results page differs between them.
3. Export the queries. Group them by rounded position, and take the median CTR of each group.
4. Look at the queries with many impressions and a CTR far below their group. Google suggests the same approach with a bubble chart and reference lines.[^5]

With few impressions, one click changes the rate a lot. At 50 impressions, the step from one click to two is the step from 2% to 4%.

## What a low rate at a good position means

Search for the query yourself before you edit anything. Google suggests looking for three signs:[^5]

| Reason | What to do |
|---|---|
| Competitors show rich results | Add [structured data](doc:concepts/seo/structured-data) if your page qualifies |
| The query is about something else | Leave it alone |
| The answer is already on the results page, such as your opening hours | Nothing. It worked |

## Change the title, then wait

You supply the title and description, but Google decides what to show. Title links are generated automatically from several sources, among them your `<title>`, headings and links to the page.[^6] Snippets come mainly from the page text and vary by query.[^7] So look at the live result first. If Google already shows something else, changing your tag may change nothing.

Long titles are cut to fit the width of the device, not at a number of characters.[^6] Put the words that set your page apart first. More in [title length](doc:concepts/seo/meta-title-length) and [meta descriptions](doc:concepts/seo/meta-description-length).

Google needs a few days to a few weeks to pick up a new title.[^6] Note the date the live result changed and count from there. To know whether the title caused a change, and not the season or an update, run a [split test](doc:concepts/seo/split-testing-seo-variants) over many pages.

Whether clicks themselves affect ranking is covered under [user experience metrics](doc:concepts/seo/user-experience-metrics#clicks-in-search-results).
