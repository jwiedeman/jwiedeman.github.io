---
title: BigQuery export
summary: Link a Google Cloud project to get every raw event in your own database. Free properties can export; the daily table is limited to one million events a day.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9358801
  - https://support.google.com/analytics/answer/9823238
  - https://support.google.com/analytics/answer/7029846
  - https://support.google.com/analytics/answer/12769371
  - https://docs.cloud.google.com/bigquery/docs/sandbox
  - https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
  - https://support.google.com/analytics/answer/13965727
order: 14
---

The export is how a free property keeps detailed data beyond [[fact:google-analytics#retention_max]], and the only full event-by-event record. Set it up on the first day, even if nobody will query it yet. It cannot fill in the days before you linked it.

## Link it

You need the Editor role in GA4 and Owner on the Cloud project.

1. In [Google Cloud](https://console.cloud.google.com), create a project and enable the **BigQuery API**. Add billing; see the warning below.
2. In GA4, open [[fact:google-analytics#bigquery_path]] and click **Link**.
3. Choose the project and the **location**. Match the region of your other data, or the EU if your policy requires it. It is awkward to change later.
4. Choose the streams, and exclude noisy events if you are near the limit.
5. Choose the export type and submit.

Tables appear within 24 hours in a dataset named `analytics_` followed by your property ID.

## Export types

| | Daily | Streaming | Fresh Daily |
|---|---|---|---|
| Who | Everyone | Anyone with Cloud billing | 360 only |
| Arrives | Usually by early or mid-afternoon the next day, not guaranteed | Within minutes | Through the day, mostly complete by 5 am |
| Limit, free version | [[fact:google-analytics#bigquery_daily_limit]] a day | None | Not available |
| Weakness | Late | May have gaps; no traffic source for new users | Not for the largest properties |

Daily tables are named `events_YYYYMMDD` and streaming tables `events_intraday_YYYYMMDD`. With both on, the streaming table is deleted once the daily one is complete.

Daily is enough for most. Streaming adds a Google charge of $0.05 per gigabyte, which is about 600,000 events.

**User-data export** is a separate option that writes one row per user with audiences, lifetime value and predictions.

## Over the limit

If you regularly pass the daily limit, Google emails editors and administrators, then pauses the daily export. Missed days are not sent later. Exclude events you do not need, or use streaming.

## Cost

GA4 does not charge for the export. BigQuery charges for storage and for the data your queries read. Its free tier includes 1 TiB of queries a month, which covers most small sites.

**Without billing** you are in the BigQuery sandbox. Tables there expire after 60 days, storage stops at 10 GiB, and streaming does not work. That defeats the purpose, so add a payment method and a budget alert. If the payment method later fails, the export stops and the gap cannot be refilled.

## What is not in it

- Estimates for people who refused consent, and Google signals data.
- Google Ads conversions, and data imported from linked products.
- Some modeling and attribution that reports add. `session_traffic_source_last_click` comes close for sessions.

Events from people who refused under advanced consent mode **are** in it, without a stable ID.

Daily tables can change for three days after their date. Wait that long before treating a day as final. To read them, see [Query the export](doc:google-analytics/use/query-bigquery).
