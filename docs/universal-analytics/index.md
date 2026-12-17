---
title: Universal Analytics
summary: Google Analytics before GA4. It ran from 2005 to July 2024, when Google shut it down and deleted the data. Its property IDs began with UA-.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/11583528
  - https://support.google.com/analytics/answer/9964640
  - https://support.google.com/analytics/answer/11091422
  - https://googleblog.blogspot.com/2005/11/circle-of-analytics.html
  - https://analytics.googleblog.com/2012/10/universal-analytics.html
  - https://web.archive.org/web/20161127211914/https://developers.google.com/analytics/devguides/collection/upgrade/
---

Universal Analytics is gone. Standard properties stopped recording on [[fact:universal-analytics#standard_stop]], and from [[fact:universal-analytics#final_stop]] Google closed the reports and the API and deleted the data. It cannot be recovered. The replacement is [Google Analytics 4](doc:google-analytics).

If you look after an old site, start with one of these:

- [Find and remove the old code](doc:universal-analytics/troubleshoot/remove-old-code). Do not delete it blindly: some sites still feed GA4 through it.
- [Match old concepts to GA4](doc:universal-analytics/reference/ga4-mapping).
- [What happened to the data](doc:universal-analytics/history/shutdown).

## What the name covers

Strictly, Universal Analytics was the version Google announced in October 2012. Before it came what Google later called Classic Analytics. By 2016 every property had been moved to the new system, and people now use "Universal Analytics" or "UA" for everything before GA4. This book covers all of it.

| Period | Page code | Usually called |
|---|---|---|
| 2005 | `urchin.js` | Urchin from Google, then Google Analytics |
| 2007 | `ga.js` | Classic Analytics |
| 2013 | `analytics.js` | Universal Analytics |
| 2017 | `gtag.js` with a `UA-` ID | Universal Analytics |

## How it worked

1. You created a property and got an ID such as `UA-12345-1`.
2. A script on every page stored a random visitor ID in a first-party cookie.
3. Each page view, event or order was sent to Google as a **hit**.
4. Google grouped hits into **sessions**, and sessions into **users**.
5. Each [view](doc:universal-analytics/setup/views-and-filters) applied its filters and goals, and you read the reports there.

The session was the center of everything. Traffic sources, bounce rate, goals and conversion rate were all counted per session. GA4 is built around the event instead, which is why the two never matched.

## Why it won

It was free, it needed one snippet, and it was tied to Google's advertising. Reports worked without much setup: a small business could paste the code and have useful numbers the next day. Many people still miss that.

## Where it fell short

- It was designed for pages. Apps and single-page sites had to imitate page views.
- A visit with one page had a duration of zero, however long the person read.
- Data that passed through a filter was changed for good.
- [Sampling](doc:universal-analytics/reference/limits#sampling) applied to custom queries on larger sites unless you paid for 360.
- Raw data was available only in the paid version.
