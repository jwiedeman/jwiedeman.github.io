---
title: Universal Analytics
summary: Google Analytics before GA4. It ran from 2005 to July 2024, when Google shut it down and deleted the data. Its property IDs began with UA-.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
      - "You won't be able to access any Universal Analytics properties or the API (not even with read-only access), and all data will be deleted."
      - "your data will be permanently deleted by Google and won't be recoverable"
      - "the tracking code, which starts with \"UA-\" followed by a series of numbers, e.g. UA-000000-1"
      - "however only if your UA tags are still on your website"
  - url: https://googleblog.blogspot.com/2005/11/circle-of-analytics.html
    quotes:
      - "so today we're launching Google Analytics. The same service (which used to be called Urchin from Google)"
      - "We've integrated it with AdWords, it's easier to use – and it's free."
  - url: https://analytics.googleblog.com/2012/10/universal-analytics.html
    quotes:
      - "October 29, 2012"
      - "we're now starting to offer \"Universal Analytics.\""
  - url: https://analytics.googleblog.com/2013/10/an-easy-way-to-upgrade-to-universal_23.html
    quotes:
      - "upgrade your existing properties from classic Google Analytics to Universal Analytics"
      - "Classic Analytics properties that don't initiate a transfer will be auto-transferred to Universal Analytics in the coming months"
  - url: https://analytics.googleblog.com/2007/12/announcing-new-graphing-tools-gajs.html
    quotes:
      - "the old tracking code (which uses urchin.js) and the new tracking code (which uses ga.js)"
  - url: https://analytics.googleblog.com/2013/03/expanding-universal-analytics-into.html
    quotes:
      - "get the new analytics.js code snippet"
  - url: https://www.cardinalpath.com/blog/google-analytics-new-global-site-tag-offers-unified-google-product-tracking
    quotes:
      - "August 24, 2017"
      - "nestled within gtag.js is the Universal Analytics analytics.js"
  - url: https://support.google.com/analytics/answer/2992042
    quotes:
      - "first-party cookie named _ga that stores a Google Analytics client ID"
  - url: https://support.google.com/analytics/answer/11091422
    quotes:
      - "the basic unit of collected data is referred to as a hit"
  - url: https://support.google.com/analytics/answer/2649553
    quotes:
      - "A reporting view is the level in an Analytics account where you can access reports and analysis tools."
  - url: https://www.cardinalpath.com/blog/comparing-universal-analytics-to-google-analytics-4-15-key-differences-to-know
    quotes:
      - "While the Google Analytics Universal event model is session-based, the Google Analytics 4 data model is event-based."
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "UA counts only one conversion per session for each goal."
      - "it's common practice to set up a manual pageview for single-page applications (SPAs)"
  - url: https://support.google.com/analytics/answer/1009409
    quotes:
      - "These single-page sessions have a session duration of 0 seconds"
  - url: https://support.google.com/analytics/answer/1033162
    quotes:
      - "Filtering your incoming hits permanently includes, excludes, or alters those hits in that view"
  - url: https://support.google.com/analytics/answer/2637192
    quotes:
      - "Default reports are not subject to sampling."
      - "Analytics 360: 100M sessions at the view level"
  - url: https://support.google.com/analytics/answer/3437618
    quotes:
      - "This feature is only available in Analytics 360"
      - "You can export session and hit data from a Google Analytics 360 account to BigQuery"
---
Universal Analytics is gone. Standard properties stopped recording on [[fact:universal-analytics#standard_stop]], and from [[fact:universal-analytics#final_stop]] Google closed the reports and the API and deleted the data. It cannot be recovered.[^1] The replacement is [Google Analytics 4](doc:google-analytics).

If you look after an old site, start with one of these:

- [Find and remove the old code](doc:universal-analytics/troubleshoot/remove-old-code). Do not delete it blindly: some sites still feed GA4 through it.[^1]
- [Match old concepts to GA4](doc:universal-analytics/reference/ga4-mapping).
- [What happened to the data](doc:universal-analytics/history/shutdown).

## What the name covers

Strictly, Universal Analytics was the version Google announced in October 2012.[^3] Before it came what Google later called classic Google Analytics. In 2013 Google began moving every property to the new system,[^4] and people now use "Universal Analytics" or "UA" for everything before GA4. This book covers all of it.

| Period | Page code | Usually called |
|---|---|---|
| 2005 | `urchin.js` | Urchin from Google, then Google Analytics[^2] |
| 2007 | `ga.js`[^5] | Classic Analytics |
| 2013 | `analytics.js`[^6] | Universal Analytics |
| 2017 | `gtag.js` with a `UA-` ID[^7] | Universal Analytics |

## How it worked

1. You created a property and got an ID such as `UA-12345-1`.[^1]
2. A script on every page stored a visitor ID in a first-party cookie.[^8]
3. Each page view, event or order was sent to Google as a **hit**.[^9]
4. Google grouped hits into **sessions**, and sessions into **users**. See [Sessions and metrics](doc:universal-analytics/reference/sessions-and-metrics).
5. Each [view](doc:universal-analytics/setup/views-and-filters) applied its filters and goals, and you read the reports there.[^10]

The session was the center of everything. Traffic sources, bounce rate, goals and conversion rate were all counted per session. GA4 is built around the event instead,[^11] which is one reason the two never matched.

## Why it won

It was free, and it was tied to Google's advertising.[^2] It needed one snippet, and reports worked without much setup: a small business could paste the code and have useful numbers soon after.

## Where it fell short

- It was designed for pages. Single-page sites had to send page views by hand.[^12]
- A visit with one page and nothing else had a duration of zero, however long the person read.[^13]
- Data that passed through a filter was changed for good.[^14]
- [Sampling](doc:universal-analytics/reference/limits#sampling) applied to custom queries on larger sites. Paying for 360 raised the threshold.[^15]
- Session and hit data could be exported only from the paid version, to BigQuery.[^16]
