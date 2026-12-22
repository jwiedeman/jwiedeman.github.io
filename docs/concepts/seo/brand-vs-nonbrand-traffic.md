---
title: "Brand and non-brand traffic"
group: "Measuring"
order: 4
summary: "Split searches for your name from all the others, with Search Console's branded filter, a regular expression or the API, and know what each one leaves out."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/blog/2025/11/search-console-branded-filter
    quotes:
      - "Update on March 11, 2026: The branded queries filter is now available to all eligible sites."
      - "You can apply this filter across all search types (web, image, video, and news)"
      - "It is determined by an internal, AI-assisted system."
      - "It includes your website brand name in all languages, typos"
      - "queries that don't include the brand name but refer to a unique product or service of the site"
      - "is NOT based on a regular expression method"
      - "some queries may occasionally be misidentified"
      - "This is only available for top level properties"
      - "This is only available for sites with a sufficient volume of queries and impressions"
      - "Branded queries typically lead to higher-ranking pages from your site and result in higher click-through rates"
      - "it has no effect on how Google Search ranking works"
  - url: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
    quotes:
      - "Data is available starting February 21, 2026, and only for top-level properties with sufficient query and impression volume"
      - "Filtering or grouping by \"brandedClassification\" can't be combined with a \"query\" filter in the same request."
      - "RE2 syntax regular expression that must not be matched"
  - url: https://developers.google.com/search/blog/2021/06/regex-negative-match
    quotes:
      - "the Performance report filter supports both matching and not matching regex filters"
      - "appears after picking the \"Custom (regex)\" option in the filter selector"
      - "willow tree|wilow tree|willowtree|willowtee"
  - url: https://developers.google.com/search/blog/2022/10/performance-data-deep-dive
    quotes:
      - "Anonymized queries are those that aren't issued by more than a few dozen users over a two-to-three month period."
      - "The anonymized queries are omitted whenever a filter is applied"
  - url: https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic
    quotes:
      - "The Referer header doesn't include the search query that the user entered."
  - url: https://developers.google.com/search/blog/2026/11/search-analytics-api-update
    quotes:
      - "For other properties, the response won't include any rows."
---

A branded search already had you in mind. A non-branded one did not. Advertising, press and word of mouth move the first; pages and rankings mostly move the second. In a single total, a busy campaign can hide a fall in rankings, so report them apart.

## Use the branded filter first

The Performance report for search results in Search Console has a filter with two views, **Branded** and **Non-branded**. Since 11 March 2026 it has been open to all eligible sites, and it works for web, image, video and news results.[^1]

Google sorts the queries with an AI-assisted system, not a word list. It includes misspellings, your name in other languages, and queries that name only a product or service unique to you. It makes some mistakes, and it has no effect on ranking.[^1]

If you cannot see the filter, there are two likely reasons:[^1]

- The property is a subdomain or a folder. Only top-level properties have it.
- The site has too few queries and impressions.

The filter works from Google's classification, not from a list you can edit. If your brand is an ordinary word, or you count a reseller's product as non-brand, make your own rule.

## Write your own rule

In the query filter, choose **Custom (regex)**. A second menu switches between matching and not matching.[^3] List the variants with `|` between them, as in Google's example:

```text
willow tree|wilow tree|willowtree|willowtee
```

Look through the matches before you trust it. A short name also matches inside longer words. Keep the expression with your reports and use the same one every month, because a changed rule looks like changed traffic.

## The two halves do not add up to the total

Search Console hides queries that no more than a few dozen people made over two to three months. Their clicks are in the chart total, but vanish as soon as you filter by query.[^4] So with a regular expression, "matching" plus "not matching" comes to less than the unfiltered figure.

Do not label the difference non-brand. It is unknown. Show three lines: brand, non-brand and hidden.

## Pull it from the API

The Search Analytics API has a `brandedClassification` dimension with the values `BRANDED` and `NON_BRANDED`. Its data starts on 21 February 2026, and it cannot be combined with a `query` filter in one request.[^2] A property that is not eligible gets no rows back, which is easy to mistake for no traffic.[^6]

```json
{
  "startDate": "2026-11-01",
  "endDate": "2026-11-30",
  "dimensions": ["date", "brandedClassification"]
}
```

We have not run this request against a live property. For earlier dates, use `includingRegex` and `excludingRegex` on `query`.[^2]

## Why analytics cannot do this

The search query is not passed to your site when someone clicks,[^5] so no analytics tool can tell a branded visit from another. Splitting by landing page is a rough stand-in: most visits to the home page may be branded, but not all of them.

## Read the split

- **Brand falls, non-brand holds.** Look at advertising, press and season before you look at the site.
- **Non-brand falls, brand holds.** Follow the steps for [ranking drops](doc:concepts/seo/historical-ranking-fluctuations).
- **Click-through rate changes but neither half does.** The mix moved. Branded queries usually get more clicks per impression,[^1] so a growing non-brand share lowers the site average even when nothing is wrong. See [click-through rate](doc:concepts/seo/organic-click-through-rate-ctr).

There is no healthy ratio to aim for. It depends on how well known you are and how much you publish.
