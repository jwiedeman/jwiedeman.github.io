---
title: "Keyword cannibalization"
group: "Content"
order: 6
terms: ["keyword cannibalization"]
summary: "Two of your pages appearing for one search is not a fault in itself. How to tell when it is, and whether to merge, redirect or leave them."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.searchenginejournal.com/google-answers-seo-question-about-keyword-cannibalization/556472/
    quotes:
      - "If you have 3 different pages appearing in the same search result, that doesn't seem problematic to me"
      - "Reduce unnecessary duplication and spend your energy on a fantastic page, sure."
      - "pages aren't duplicates just because they happen to appear in the same search results page"
  - url: https://developers.google.com/search/docs/appearance/ranking-systems-guide
    quotes:
      - "we generally won't show more than two web page listings from the same site in our top results"
      - "we may still show more than two listings in cases where our systems determine it's especially relevant to do so"
      - "Site diversity generally treats subdomains as part of a root domain."
      - "In such cases, our systems show only the most relevant results to avoid unhelpful duplication."
  - url: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
    quotes:
      - "Zero or more dimensions to group results by."
      - "Valid range is 1–25,000; Default is 1,000"
      - "If you group or filter by page, you cannot aggregate by property."
  - url: https://developers.google.com/search/blog/2022/10/performance-data-deep-dive
    quotes:
      - "Anonymized queries are those that aren't issued by more than a few dozen users over a two-to-three month period."
      - "omitted from the tables"
      - "is 50,000 rows per day per site per search type"
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "Redirects: A strong signal that the target of the redirect should become canonical."
      - "duplicate or very similar pages"
      - "because it will completely block the page from Search"
      - "helps search engines to be able to consolidate the signals they have for the individual URLs (such as links to them) into a single, preferred URL"
---

Keyword cannibalization is the idea that two pages on your site hurt each other by targeting the same search. We found no such penalty in Google's documentation. Asked about it, Google's John Mueller said that three of your pages in one search result does not look like a problem just because it is more than one, and that pages are not duplicates merely because they appear together, as reported by Search Engine Journal.[^1]

What can be real is plain duplication: two pages doing one job, each half as good as a single page would be. Mueller's advice was to cut unnecessary duplication and put the effort into one excellent page.[^1]

## What Google does with several pages from one site

Google's site diversity system generally shows no more than two listings from a site in the top results, with exceptions where more are especially relevant. Subdomains usually count as the same site. A separate system leaves out results that are very similar to each other.[^2] So a third page on the same subject may never be shown next to the other two, which makes it wasted work, not a penalty.

## Find the pairs

List the queries that return more than one of your pages. The Search Console API can group by query and page together:[^3]

```json
{
  "startDate": "2026-09-01",
  "endDate": "2026-11-30",
  "dimensions": ["query", "page"],
  "rowLimit": 25000
}
```

Send it to the `searchAnalytics/query` method, then keep the queries that have two or more pages with a meaningful number of impressions. We have not run this sample against a live property.

Two limits to know about. Rare queries are left out for privacy, and API exports stop at 50,000 rows a day per site and search type.[^4] Each request returns 25,000 at most,[^3] so use `startRow` to fetch the rest. Also, grouping by page changes how the numbers are added up,[^3] so the totals will not match a report by query alone.

Expect a long list, mostly harmless. Your brand name will return many pages, and should.

## Decide what each pair needs

Open both pages and ask whether one visitor would want both.

| What you find | What to do |
|---|---|
| Different needs: a guide and a product page | Leave them. Link each to the other |
| Same need, both worth something | Merge the best of both into one URL and permanently redirect the other |
| Same need, one is worthless | Redirect it to the good page |
| Near-identical pages that must both exist, such as print or campaign versions | [Canonical tag](doc:concepts/seo/canonical-issues) on the copy |
| The wrong one ranks | Improve the right one, and link to it from the other with words that say what it is |

A redirect is a strong signal that the target should be the canonical page. Canonicalization is meant for duplicate or very similar pages, where it combines signals such as links.[^5] It is the wrong tool for two different articles on one subject. Google also advises against using `noindex` to pick between duplicates, because it removes the page from search completely.[^5]

## Before you merge

A merge can lose traffic. Export the queries for both pages first and make sure the combined page still answers all of them. If each page earns clicks from different searches, they were not competing, and the best choice is to do nothing.

To avoid making new pairs, plan by [what searchers want](doc:concepts/seo/search-intent-matching) and not by phrase.
