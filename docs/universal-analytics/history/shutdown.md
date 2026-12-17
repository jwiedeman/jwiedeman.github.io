---
title: Shutdown
summary: Recording stopped on 1 July 2023, or a year later for 360. In July 2024 Google closed the reports and the API and deleted the data.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/11583528
  - https://blog.google/products/marketingplatform/analytics/prepare-for-future-with-google-analytics-4/
  - https://blog.google/products/marketingplatform/analytics/turn-insights-roi-google-analytics/
  - https://support.google.com/analytics/answer/9964640
  - https://blog.google/products/ads-commerce/google-analytics-360-ga4-update/
  - https://martech.org/the-universal-analytics-shutdown-has-finally-begun/
  - https://developers.google.com/analytics/legacy/universal-analytics
order: 2
---

## What happened when

| Date | Standard | 360 |
|---|---|---|
| 16 March 2022 | End announced for 1 July 2023 | End announced for 1 October 2023 |
| 27 October 2022 | No change | Moved to 1 July 2024 |
| March 2023 | GA4 properties created automatically, unless the owner opted out | Not applicable |
| [[fact:universal-analytics#standard_stop]] | Recording stopped, in stages over some weeks. Reports stayed readable | Continued, if there was a current 360 order |
| 29 January 2024 | Realtime, cohort, lifetime value and some other reports withdrawn | The same |
| Early March 2024 | New properties, annotations and demographic reports withdrawn | Also unsampled reports, custom tables and the realtime BigQuery export; remarketing and bidding for traffic from the European Economic Area |
| 30 June 2024 | Last day to export | Last day to request a BigQuery backfill |
| [[fact:universal-analytics#final_stop]] | All access ended within about a week, and data was deleted | The same |

If a chart has a final figure in early July 2023, remember that the cut-off was staggered. The last days are incomplete, and differ from one property to the next.

## What was lost

- Reports, the reporting API and everything built on it, such as Looker Studio dashboards.
- Goals, ecommerce transactions and audiences that Google Ads had been using. Campaigns that bid on them had to be moved to GA4.
- Settings: filter rules, goal definitions, and the list that says what each [custom dimension](doc:universal-analytics/setup/custom-dimensions) number meant.
- The developer guides. Their addresses now lead to one page saying the product is no longer available.

## What was not

- Anything you had exported, including BigQuery tables from 360.
- The old tags. They still run, and a saved copy of the **connected site tag** settings still passes data to GA4 on some sites. See [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code#2-check-whether-ga4-depends-on-it).
- The account itself, with its users and any GA4 properties.

## Why Google did it

Google's stated reason was that Universal Analytics was built for desktop websites, separate sessions and cookies that are easy to read, and that this was going out of date. It also pointed to privacy rules. GA4 puts websites and apps in one model and fills gaps with estimates.

The change was unpopular. GA4 was not a new version of the same reports but a different product, history could not be moved across, and people with a working setup had to build another. The lesson applies to any hosted tool: keep your own copy of the numbers that matter. For GA4, the [BigQuery export](doc:google-analytics/setup/bigquery-export) does that, but only from the day you turn it on.
