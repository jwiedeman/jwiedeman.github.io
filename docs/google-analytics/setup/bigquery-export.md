---
title: BigQuery export
summary: Link GA4 to BigQuery, choose daily or streaming exports, and check for late events, missing tables and export limits.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "You can export all of your raw events from Google Analytics properties"
      - "Typically exports mid-afternoon in your property's timezone, but can be delayed until later in the day or the next day"
      - "operates without a completeness SLO and may contain data gaps"
      - "New user and new session traffic source data is excluded from export"
      - "Data typically arrives by 5am"
      - "Only available for \"Normal\" and \"Large\" 360 properties."
      - "Exports all the raw, unsampled event data once per day from the previous day"
      - "This table is deleted when events_YYYYMMDD is complete."
      - "at the rate of $0.05 per gigabyte of data. 1 gigabyte equates to approximately 600,000 Google Analytics events"
      - "BigQuery contains only the raw event data that Google Analytics receives from the client."
      - "then Analytics will update the table through 20220104 with events that are timestamped 20220101"
      - "On occasion, Analytics may update the daily tables anytime after the 2-calendar-day window"
      - "cookieless pings collected by Analytics will be present in the BigQuery export"
  - url: https://support.google.com/analytics/answer/9823238
    quotes:
      - "You must be an Editor or above on the Google Analytics account"
      - "You must also use an email address that has OWNER access to the BigQuery project"
      - "Under Google Cloud APIs, click BigQuery API. On the following page, click Enable."
      - "In Admin, under Product Links, click BigQuery Links."
      - "Select a location for the data."
      - "select which data streams to include with the export and specific events to exclude from the export"
      - "Select either or both a Daily (once a day) or Streaming (continuous) export of data."
      - "After changing the location, you may have a gap in your data"
      - "without the need to delete the link to BigQuery. This helps prevent a gap in data"
      - "data should start flowing to your BigQuery project within 24 hours"
      - "There is no limit on the number of events for Streaming export."
      - "the daily BigQuery export will be paused and previous days' exports will not be reprocessed"
      - "Property editors and administrators will receive an email notification each time a property they manage exceeds the daily limit."
      - "Analytics may pause daily exports immediately"
      - "BigQuery charges for usage with two pricing components: storage and query processing."
      - "If the export is interrupted due to an invalid payment method, we are not able to re-export data for that time."
  - url: https://support.google.com/analytics/answer/7029846
    quotes:
      - "This table is deleted at the end of each day once events_YYYYMMDD is complete."
      - "Analytics will update the daily tables (events_YYYYMMDD) with events for those dates for up to three days after the dates of the events."
      - "a single dataset named \"analytics_<property_id>\" is added to your BigQuery project"
      - "contains the last-click attributed session traffic source data across Google ads and manual contexts"
  - url: https://support.google.com/analytics/answer/12769371
    quotes:
      - "When you set up BigQuery Export, you have the option to include a daily export of user data."
      - "Contains a row for every pseudonymous identifier."
      - "Contains a row for every user ID."
      - "Lifetime total revenue (in USD)"
      - "Probability that a user who was active in the last 28 days will log a purchase event"
  - url: https://docs.cloud.google.com/bigquery/docs/sandbox
    quotes:
      - "You are granted a lifetime limit of 10 GiB of storage."
      - "free tier of 1 TiB of processed query data each month"
      - "partitions automatically expire after 60 days"
      - "does not support several BigQuery features, including but not limited to the following: Streaming data"
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "None of the modeled data is available in the BigQuery event export."
      - "Google Signals information is not available in the BigQuery export"
      - "each session will have a different user_pseudo_id"
      - "since Google Analytics implements its own attribution model at session level"
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "there's no plan for Google Ads conversions to be exported through BigQuery"
  - url: https://discuss.google.dev/t/ga4-bigquery-all-data/153245
    quotes:
      - "when you link GA4 with BigQuery, the data export begins only from the moment the connection is established"
      - "GA4 does not have a native option to backfill historical data to BigQuery for periods prior to the connection"
  - url: https://support.google.com/analytics/answer/7667196
    quotes:
      - "When data reaches the end of the retention period, it is deleted automatically on a monthly basis."
      - "the data retention setting does not affect standard aggregated reports"
order: 14
---

The export is how a free property keeps every raw event[^1] beyond [[fact:google-analytics#retention_max]]. After that GA4 deletes its own user and event data, and only the totals in standard reports remain.[^9] Set it up on the first day, even if nobody will query it yet.

## Link it

The export starts when you link it and cannot fill in earlier days. Google's help pages do not say so; the source is an answer on Google's developer forum.[^8]

You need the Editor role in GA4 and Owner on the Cloud project.[^2]

1. In [Google Cloud](https://console.cloud.google.com), create a project and enable the **BigQuery API**.[^2] Check the [sandbox limits](doc:google-analytics/setup/bigquery-export#cost) before deciding whether to enable billing.
2. In GA4, open [[fact:google-analytics#bigquery_path]] and click **Link**.[^2]
3. Choose the project and the **location**.[^2] Match the region of your other data, or the EU if your policy requires it. Changing it later means moving the dataset. If you delete and recreate the link to do that, you lose the days between; Google suggests BigQuery's cross-region dataset replication to avoid the gap.[^2]
4. Choose the streams, and exclude noisy events if you are near the limit.[^2]
5. Choose the export type and submit.[^2]

Data starts to arrive within 24 hours,[^2] in a dataset named `analytics_` followed by your property ID.[^3]

## Export types

Google compares them like this:[^1]

| | Daily | Streaming | Fresh Daily |
|---|---|---|---|
| Who | Everyone | Everyone, but not in the billing-free sandbox[^5] | 360 only |
| Arrives | Usually by mid-afternoon the next day, not guaranteed | Within minutes | Through the day; the previous day is typically there by 5 am |
| Limit, free version | [[fact:google-analytics#bigquery_daily_limit]] a day | None | Not available |
| Weakness | Late | May have gaps; no traffic source for new users and sessions | Not for the largest properties |

Daily tables are named `events_YYYYMMDD` and streaming tables `events_intraday_YYYYMMDD`. With both on, the streaming table is deleted once the daily one is complete.[^1]

Daily is enough for most. Streaming adds a Google charge of $0.05 per gigabyte, which is about 600,000 events.[^1]

**User-data export** is a separate option. It writes one table with a row per browser or app and another with a row per User-ID, holding audiences, lifetime value and predictions.[^4]

## Over the limit

Google emails editors and administrators each time you pass the daily limit. If it keeps happening, the daily export is paused, and a large excess can pause it at once. Missed days are not sent later.[^2] Exclude events you do not need, or use streaming.

## Cost

BigQuery charges for storage and for the data your queries read.[^2] Its free tier includes 1 TiB of queries a month.[^5]

**Without billing** you are in the BigQuery sandbox. Tables expire after 60 days, storage is limited to 10 GiB and streaming is unavailable.[^5] The sandbox can work for a short test. For an ongoing archive, plan for billing and set a budget alert. If the payment method later fails, the export stops and the gap cannot be refilled.[^2]

## What is not in it

- Estimates for people who refused consent, and Google signals data.[^6]
- Google Ads conversions,[^7] and reports that come from linked products. The export holds only the events GA4 receives from your site or app.[^1]
- The session attribution that reports apply.[^6] The `session_traffic_source_last_click` field comes close.[^3]

Events from people who refused under [advanced consent mode](doc:google-analytics/setup/consent#basic-or-advanced) **are** in it,[^1] with a different ID for each session.[^6]

## Why yesterday's numbers changed

Daily tables can receive late events for three days after the event date. Google can also reprocess older data in exceptional cases.[^1][^3]

Suppose you run both exports and want the total for December 1.

| When you check | What to do |
|---|---|
| December 1 | Use `events_intraday_20261201` for a provisional count. Streaming can have gaps.[^1] |
| December 2 | Look for `events_20261201`. Its arrival can be delayed. Once the daily table is complete, Google deletes the intraday table.[^1][^3] |
| Through December 4 | Refresh the December 1 total from the daily table to pick up late arrivals.[^3] |
| December 5 | Use the refreshed daily total for routine reporting. Retain a way to rerun older dates if Google reprocesses them.[^1] |

If you save daily totals in a dashboard table, replace the previous total for each date you refresh. Appending the full count again would double-count earlier events. See [SQL for the GA4 export](doc:google-analytics/use/query-bigquery#users-sessions-and-views-by-day).
