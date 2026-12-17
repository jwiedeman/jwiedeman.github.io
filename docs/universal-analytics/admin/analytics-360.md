---
title: Analytics 360 (Premium)
summary: The paid version, sold as Premium from 2011 and as Analytics 360 from 2016. It had higher limits, raw data in BigQuery and a service agreement.
status: reviewed
checked: 2026-12-16
sources:
  - https://analytics.googleblog.com/2011/09/introducing-google-analytics-premium.html
  - https://blog.google/products/marketingplatform/360/introducing-google-analytics-360-suite/
  - https://web.archive.org/web/20211201140250/https://marketingplatform.google.com/about/analytics-360/compare/
  - https://support.google.com/analytics/answer/2637192
  - https://support.google.com/analytics/answer/1070983
  - https://support.google.com/analytics/answer/1009671
  - https://web.archive.org/web/20230103082623/https://support.google.com/analytics/answer/3437719
  - https://support.google.com/analytics/answer/11583528
---

| | Standard | 360 |
|---|---|---|
| Hits per month | [[fact:universal-analytics#hits_per_month]] | Set by contract, up to 2 billion |
| Data freshness | No promise; normally 24 to 48 hours | Within 4 hours, by agreement |
| Custom dimensions and metrics | [[fact:universal-analytics#custom_dimensions]] each | 200 each |
| Sampling of custom queries | Above [[fact:universal-analytics#sampling_threshold]] | Above 100 million sessions |
| Rows per daily table | 50,000 | 1,000,000 |
| Unsampled reports, custom tables | No | Yes |
| BigQuery export | No | Yes |
| Roll-up of several properties | No | Yes |
| Display & Video 360, Search Ads 360 | No | Yes |
| Payment | Free | Contract, invoiced |

Google described the price in 2011 only as a fixed annual fee. We could not confirm a figure from Google.

The limits of [[fact:universal-analytics#hits_per_session]] hits per session and 200,000 per user per day applied to both versions.

## The BigQuery export

This is the only detailed Universal Analytics data that still exists anywhere, because it was copied into the customer's own Google Cloud project. If your company had 360, look for a dataset containing tables named `ga_sessions_YYYYMMDD`.

- One row is one **session**. The hits are nested inside it, and products are nested inside hits.
- GA4's export is different: one row is one event, in tables named `events_YYYYMMDD`. Old queries do not work on it.

```sql
SELECT
  date,
  SUM(totals.visits) AS sessions,
  SUM(totals.pageviews) AS pageviews,
  SUM(totals.transactions) AS transactions
FROM `my-project.123456789.ga_sessions_*`
WHERE _TABLE_SUFFIX BETWEEN '20230101' AND '20230131'
GROUP BY date
ORDER BY date;
```

`totals.visits` is empty for sessions that had only non-interaction events, which is why `SUM` gives the session count from the reports and `COUNT(*)` gives more.

Check whether the dataset has an expiry date or an owner who has left. Nobody can export it again.

## How it ended

360 properties had a year longer than the rest, until [[fact:universal-analytics#final_stop]]. Several features were switched off early, between January and March 2024. See [Shutdown](doc:universal-analytics/history/shutdown). Analytics 360 is still sold, for GA4 properties.
