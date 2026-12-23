---
title: "Empty search results"
group: "Site health"
order: 4
summary: "What to show when a site search finds nothing, how to record those searches, and which status code to send."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.nngroup.com/articles/search-no-results-serp/
    quotes:
      - "No Results pages must clearly state that no results have been found to match the user's search terms."
      - "we often see people running into No Results pages when the content exists, but for some reason doesn't show up as a match for their query"
      - "users can easily overlook or misunderstand the message"
      - "mistaking these for search results"
      - "Providing a search box (with the original query still in it for easy editing)"
  - url: https://baymard.com/blog/no-results-page
    quotes:
      - "nearly 50% of sites fail to provide users with effective ways to recover from a search that yields no results"
      - "users rarely read or apply them effectively"
      - "First suggest one or more categories related to the user's search query"
      - "query permutations and suggesting simplified versions that are likely to produce results"
      - "Display Sales Phone Numbers, a Chat Feature, and Other Help Links"
      - "Promote Popular Products and Categories"
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - "Zero indicates a 'No Result Search Keyword'"
  - url: https://developers.google.com/crawling/docs/faceted-navigation
    quotes:
      - "Return an HTTP 404 status code when a filter combination doesn't return results."
      - "don't redirect to a common \"not found\" error page"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "soft 404 pages will continue to be crawled, and waste your budget"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "an empty page or an error message, Search Console will show a soft 404 error"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "Populated by the event parameter search_term."
---

An empty result is often a failure of the search, not of the catalog. Nielsen Norman Group reports that people often get no results for content that exists.[^1] So the page has two jobs: get the visitor to something useful now, and tell you what to fix.

## What to put on the page

Say plainly that nothing was found, where the results would have been and in type nobody can overlook, and keep the search box with the original words in it so they can be edited.[^1] Then offer a way on. Baymard, which tests online shops, found that nearly half of the sites it reviews fail at this. Its suggestions include:[^2]

- categories related to the words typed, such as "jackets" for "red winter jackets"
- a shorter version of the search that does return something
- popular products or categories
- a phone number or chat

Do not rely on tips such as "check your spelling". Baymard saw that people rarely read or use them.[^2] If you show popular products, label them as such. Nielsen Norman Group saw people mistake ads and related links for results.[^1]

## Record the searches that failed

**Matomo** has a report for this. Send the number of results with the search, and `0` marks it as a [keyword with no result](doc:matomo/setup/track-events#site-search).[^3]

**GA4** records the [search term](doc:google-analytics/reference/events#enhanced-measurement) but we know of no built-in field for the number of results. Send an event of your own from the empty page:

```js
gtag('event', 'search_no_results', { search_term: searchTerm });
```

The event name is our choice, and `searchTerm` stands for your own variable. GA4 fills its built-in **Search term** dimension from `search_term`,[^7] so there is no need to register a custom one. Take out email addresses, phone numbers and names before you send it; they are [personal data](doc:concepts/consent-and-privacy/pii-exposure).

Read the list once a month and sort it into three piles:

| Why nothing was found | Fix |
|---|---|
| You have it under another name, or it was misspelled | Add a synonym or typo tolerance in the search tool |
| You have it, but it is not in the search index | Fix the index |
| You do not have it | Decide if it deserves a page or a product |

## Status code and indexing

If [search pages are blocked or marked noindex](doc:concepts/seo/sitewide-search-functionality), as they should be, the status code of an empty one should not matter to Google. A normal 200 is fine.

Filter pages in a catalog are another matter, because Google may crawl them. When a combination of filters matches nothing, Google asks for a 404 at that same address, not a redirect to a general error page.[^4] An empty page sent with a 200 can be treated as a soft 404,[^6] which goes on being crawled for nothing.[^5] You can still show the visitor helpful content along with the 404. [Faceted navigation](doc:concepts/seo/faceted-navigation-seo) covers the rest.
