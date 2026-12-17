---
title: Limits and sampling
summary: The collection limits, the point at which custom reports became estimates, and why small values disappeared into an (other) row.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230118142632/https://developers.google.com/analytics/devguides/collection/analyticsjs/limits-quotas
  - https://web.archive.org/web/20230127003835/https://developers.google.com/analytics/devguides/collection/protocol/v1/devguide
  - https://support.google.com/analytics/answer/1070983
  - https://support.google.com/analytics/answer/2637192
  - https://support.google.com/analytics/answer/1009671
  - https://support.google.com/analytics/answer/1012040
  - https://support.google.com/analytics/answer/9964640
---

## Collection

| Limit | Standard | 360 |
|---|---|---|
| Hits per property per month | [[fact:universal-analytics#hits_per_month]] | By contract, up to 2 billion |
| Hits per session | [[fact:universal-analytics#hits_per_session]] | The same |
| Hits per user per day | 200,000 | The same |
| Burst rate, `analytics.js` and gtag.js | 20 hits, then 2 a second, except orders | The same |
| Burst rate, `ga.js` events | 10 hits, then 1 a second | The same |
| Timing hits per day | 10,000 or 1% of page views, whichever is greater | The same |
| Size of one hit | 8 KB | The same |
| Late hits | Within 4 hours of the end of the previous day | The same |

Hits over the session, day or burst limits were dropped without a message. The session limit mattered in practice: a page that sent an event on every scroll or every second of video could use up [[fact:universal-analytics#hits_per_session]], and the purchase at the end of the visit was lost.

The monthly limit was not a switch. Google warned the owner and could stop showing reports. Filters did not help, because hits were counted before filtering.

A standard account with more than 200,000 sessions a day had its reports refreshed only once a day.

## Sampling

Standard reports used every session. If you added a segment, a filter or a second dimension, or built a custom report, Google might have to go back to the raw data, and then it could use only part of it.

| Report | Sampled above |
|---|---|
| Custom query, standard | [[fact:universal-analytics#sampling_threshold]] in the date range, counted for the whole property |
| Custom query, 360 | 100 million sessions, counted for the view |
| Modified multi-channel funnels report | 1 million conversions |
| Flow reports | 100,000 sessions |

The report said "This report is based on N% of sessions". The smaller the percentage and the rarer the thing counted, the less the number means. Twelve conversions found in a 5% sample are reported as 240, and the true number could easily be 150 or 350.

People avoided it by asking for shorter periods and adding the results. That works for sessions and page views but not for users, who would be counted more than once.

## (other) rows

Reports were built from daily tables with a maximum number of rows: 50,000 in the standard version, 1,000,000 in 360. Tables covering several days held 100,000 and 150,000. Less common values beyond that were merged into **(other)**. Totals stayed right, but the list was incomplete.

The usual cause was addresses that contain a session or customer ID, which make every visit a new page.

## Configuration

| Item | Limit |
|---|---|
| Goals per view | [[fact:universal-analytics#goals_per_view]] |
| Custom dimensions, custom metrics | [[fact:universal-analytics#custom_dimensions]] each, 200 in 360 |
| Content groupings | 5 |
| Custom variables (`ga.js`) | 5 |
| Products in one hit | 200 |
