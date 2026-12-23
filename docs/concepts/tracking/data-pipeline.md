---
title: "Data pipelines"
group: "Pipelines and APIs"
order: 1
summary: "Moving analytics data into a warehouse so that a job can run twice, data can arrive late, and a silent failure gets noticed."
status: proven
checked: 2026-12-22
sources:
  - url: https://firebase.google.com/docs/analytics/debugview
    quotes:
      - "events logged by your app are batched together over the period of approximately one hour and uploaded together"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "You can backdate events up to 72 hours before collection time."
  - url: https://segment.com/docs/connections/spec/common/
    quotes:
      - "Time on Segment server clock when call was received."
      - "Calculated by Segment to correct client-device clock skew"
      - "Segment recommends using the receivedAt timestamp for analysis when chronology does not matter"
  - url: https://docs.getdbt.com/docs/build/incremental-models
    quotes:
      - "If you don't specify a unique_key, most adapters will result in append-only behavior"
      - "Columns used in this way should not contain any nulls"
      - "the transformations on your new rows of data may diverge from the historical transformations"
      - "drop the existing target table in the database before rebuilding it for all-time"
  - url: https://cloud.google.com/bigquery/docs/reference/standard-sql/dml-syntax
    quotes:
      - "operations into a single statement and perform the operations atomically"
      - "UPDATE/MERGE must match at most one source row for each target row."
  - url: https://segment.com/docs/guides/duplicate-data/
    quotes:
      - "Segment guarantees that 99% of your data won't have duplicates within an approximately 24 hour look-back window."
  - url: https://docs.getdbt.com/reference/resource-properties/freshness
    quotes:
      - "How old the most recent data can be before a freshness check reports an error."
      - "If neither is set, dbt will not check freshness for that resource."
---

A pipeline copies data from the tools that collect it to a place where you can query it together, usually a warehouse. The first run is easy. The trouble comes from the second run of the same day, from events that turn up late, and from the job that stopped three weeks ago without telling anyone.

## Keep the raw copy

Load the data as it came, then transform it inside the warehouse into separate tables. If a rule turns out to be wrong, you can run it again over the raw copy. If you transformed on the way in and kept nothing else, the original is lost, and the vendor may no longer have it.

The raw copy often holds personal data. Limit who can read it, and give it a [retention period](doc:concepts/consent-and-privacy/data-retention).

## Expect data to arrive late

Yesterday is not finished at midnight. The Firebase SDK holds app events for about an hour,[^1] and a phone without a connection holds them longer. GA4 accepts server events dated up to 72 hours back.[^2]

So load a moving window, not only yesterday. Each night, replace the last few days in full. Pick the length by measurement: compare a day's row count one day, three days and seven days later, and see when it stops changing.

Keep two times for each row, when it happened and when it arrived. Segment, for example, sends both a corrected event time and the time its server received the call.[^3] Report by the first. Use the second to find what is new, and to explain why last Tuesday's total changed.

GA4's own export has rules about [when its tables are complete](doc:google-analytics/setup/bigquery-export).

## Make every job safe to run twice

Jobs fail halfway and are run again, so a second run must not double the numbers. Two patterns work:

- **Replace a whole slice.** Delete one day and insert it again in a single transaction. This is the simplest choice for daily reports.
- **Merge by key.** Update the row if its ID exists, insert it if not. In BigQuery, `MERGE` does this in one atomic step.[^5]

Plain appending is the trap. In dbt, an incremental model without a `unique_key` generally just adds rows.[^4] Key columns must not be empty either, or rows may fail to match and be added again.[^4]

Remove duplicates from the incoming batch first. BigQuery stops with an error if two incoming rows match the same existing one.[^5] The source will not do it all for you: Segment, for one, promises that 99% of data is free of duplicates within about 24 hours, not all of it.[^6]

## When a rule changes

New logic applied only to new rows leaves a table that means one thing before March and another after. Rebuild the history when the definition changes. In dbt that is `--full-refresh`, which drops the table and builds it again from the source.[^4] Check first that the raw data still goes back far enough, or the rebuild will erase what it cannot recreate.

## Notice silence

A job that crashes sends an error. A job that never started, or that loaded zero rows, sends nothing. Check the data itself:

| Check | Catches |
|---|---|
| Age of the newest row | A stopped job or an expired token |
| Row count against the same weekday last week | Half-loaded days, a tag removed from the site |
| Share of empty values in key columns | A renamed field |
| Number of repeated IDs | A job that ran twice |
| Total against the source's own screen, for a finished day | Everything else |

dbt has a freshness check for the first one, but does nothing until you set a limit.[^7] Send the alert to the people who read the report as well, or put "data up to" with a date on the dashboard. A stale number that looks current does more damage than a missing one.

When a check fails, work from the source toward the report: did the [API](doc:concepts/tracking/third-party-api) answer, did the raw table grow, did the transformation run, is the dashboard caching? The first step that looks wrong is the place to start.
