---
title: "User experience metrics"
group: "Measuring"
order: 8
summary: "Which measures of user experience Google says it uses in ranking, which it does not, and what a US court found about clicks and Chrome data."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "There is no single signal."
      - "Core Web Vitals are used by our ranking systems."
      - "other page experience aspects don't directly help your website rank higher in search results"
      - "trying to get a perfect score just for SEO reasons may not be the best use of your time"
      - "Google Search always seeks to show the most relevant content, even if the page experience is sub-par."
      - "generally evaluate content on a page-specific basis"
      - "we do have some site-wide assessments"
  - url: https://www.google.com/intl/en_us/search/howsearchworks/how-search-works/ranking-results/
    quotes:
      - "We also use aggregated and anonymized interaction data to assess whether search results are relevant to queries."
  - url: https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1033.0_1.pdf
    quotes:
      - "Document 1033 Filed 08/05/24"
      - "Navboost is another signal that pairs queries and documents through memorizing user click data."
      - "it has trained Navboost on 13 months of user data"
      - "More recent ranking signals developed by Google rely less on user data."
      - "The more recent LLM signals did not replace Navboost and QBST in ranking."
      - "It allows Google to remember which documents users clicked after entering a query"
  - url: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
    quotes:
      - "The source of truth for Search performance will always be Search Console, while the source of truth for behavior inside your site will be Google Analytics."
      - "engagement rate shows the quality of the traffic"
  - url: https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1436.0_1.pdf
    quotes:
      - "Document 1436 Filed 09/02/25"
      - "Two exhibits suggest that popularity is based on “Chrome visit data” and “the number of anchors,”"
      - "the court can say no more, as Plaintiffs offered no testimony on the matter"
---

Two kinds of user data are well documented in Google's ranking: Core Web Vitals, and what people click in Google's own results. A third, visits recorded by Chrome, appears in court exhibits only. Your analytics figures, such as [bounce rate](doc:concepts/seo/bounce-rate) and [engagement time](doc:concepts/seo/average-time-on-page), are for you. None of the documents cited here names them as a ranking signal.

| Measure | Used in ranking? | Source |
|---|---|---|
| [Core Web Vitals](doc:concepts/web-performance/core-web-vitals) | Yes | Google's documentation[^1] |
| Clicks in Google's results | Yes | Google in general terms,[^2] a US court in detail[^3] |
| Visits recorded by Chrome | Suggested, not confirmed | Two exhibits cited by a US court[^5] |
| HTTPS, mobile layout, ads, pop-ups | Not directly, says Google[^1] | Google's documentation[^1] |
| Bounce rate, engagement time, pages per session | Not stated | None found |

## Core Web Vitals

Google says that its ranking systems use them, and in the same answer that chasing a perfect score for SEO alone may not be a good use of time. It shows the most relevant page even if the experience is poor. Where many pages are equally helpful, a good experience can help.[^1]

There is no single "page experience" score, and Google generally judges page by page, with some site-wide assessments.[^1] So fix the slow template that gets search traffic, not the average of the site. The limits, tools and delays are on the [Core Web Vitals](doc:concepts/web-performance/core-web-vitals) page.

## Clicks in search results

Google's public explanation says that it uses "aggregated and anonymized interaction data" to judge whether results are relevant.[^2]

The ruling in *United States v. Google* of 5 August 2024 is more specific. It describes a signal called Navboost that remembers which pages people clicked after a query, trained on 13 months of data. It adds that newer signals rely less on user data, but did not replace Navboost.[^3]

A second ruling in the case, of 2 September 2025, mentions a separate popularity signal. Two exhibits suggest that it draws on "Chrome visit data" and on the number of links to a page. The judge added that no testimony explained it and that he could say no more.[^5]

Be careful with what follows from that:

- Navboost concerns clicks on Google's results page. Neither passage says that Google ranks by your analytics.
- The rulings describe the system as shown at trial. Google may have changed it since.
- They give no figure to aim for. Nothing here supports a "good" click-through rate, or a fixed number of seconds before someone returns to the results.

Buying or scripting clicks is not a sensible response. Meeting the expectation that your title sets is.

## Use the rest to find problems

Google calls Search Console the source of truth for search performance, and Google Analytics for behavior on your site.[^4] Read them in the order a visitor meets them:

| Question | Where to look |
|---|---|
| Do people choose the result? | [Click-through rate](doc:concepts/seo/organic-click-through-rate-ctr) by query |
| Does the page load and respond? | Core Web Vitals report |
| Do they stay? | Engagement rate, for google / organic landing pages |
| Do they do what the page is for? | [Conversions from search](doc:concepts/seo/conversion-tracking) |

The first weak answer is where to start. A page with good clicks and poor engagement probably promises something it does not deliver. A page with good engagement and no conversions may be missing a next step, or may attract people who were never going to buy.
