---
title: "Stale data"
group: "Pipelines and APIs"
order: 2
summary: "How long analytics and ad data keeps changing after the day ends, and how to load it so that late corrections reach your tables."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "The daily export tables are created after GA collects all events for the day."
      - "The daily tables can get updated up to 72 hours beyond the date of the table"
  - url: https://experienceleague.adobe.com/en/docs/analytics/technotes/latency
    quotes:
      - "You can typically expect to see complete data in reports 2 hours after data is collected."
      - "Older hits can take longer, increasing each day up to a cap of approximately 24 hours."
  - url: https://learn.microsoft.com/en-us/advertising/guides/reports?view=bingads-13
    quotes:
      - "it can take up to two hours for the system to process the click (3 hours for conversions)"
      - "there could be unexpected adjustments that might take a week or more to resolve"
      - "there is no indication as to whether the data is complete"
      - "the service returns error code NoCompleteDataAvaliable (2004)"
      - "If set to true then the report data might not be completely processed for the last day of the requested report time."
  - url: https://developers.facebook.com/docs/marketing-api/insights/best-practices/
    quotes:
      - "Insights refresh every 15 minutes and do not change after 28 days of being reported"
  - url: https://developers.google.com/google-ads/api/docs/conversions/reporting
    quotes:
      - "Performance data for conversions is not available instantly and reports may be empty if metrics are all zero."
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "impression date of the original click, not the date of"
      - "It takes up to three hours for imported conversion statistics to appear"
      - "it can take longer than three hours"
  - url: https://matomo.org/faq/how-to/faq_41/
    quotes:
      - "will usually start processing within 1–2 hours after the end of the day in the website’s time zone"
  - url: https://docs.getdbt.com/docs/build/incremental-microbatch
    quotes:
      - "Configure a lookback to reprocess additional batches during standard incremental runs"
      - "Given the same input data, the resulting table is the same no matter how many times a batch is reprocessed."
      - "Each batch is independent and idempotent."
  - url: https://docs.getdbt.com/reference/resource-properties/freshness
    quotes:
      - "How old the most recent data can be before a freshness check reports a warning."
      - "How old the most recent data can be before a freshness check reports an error."
      - "metadata-based freshness checks are not reliable for sources defined with wildcard table identifiers"
---

A day of analytics data passes three points: it appears, it is complete, and it stops changing. Most pipelines are timed for the first and assume the third. The result is a warehouse that never quite matches the vendor's own screen, usually with too few sales and events in it.

If you are testing a tag and want to know why an event has not shown up yet, see [reporting delays](doc:concepts/tracking/real-time-reporting-delays).

## When each source settles

| Source | Usable | Can still change |
|---|---|---|
| GA4 export to BigQuery, daily tables | Once Google has collected all of the day's events | Up to 72 hours after the table's date[^1] |
| Adobe Analytics | Typically 2 hours after collection | Hits sent late with an older timestamp take up to about 24 hours to process[^2] |
| Matomo Cloud | Processing usually starts 1 to 2 hours after midnight in the site's time zone[^7] | Not stated |
| Microsoft Advertising | Clicks within 2 hours, conversions within 3 | Corrections for invalid traffic can take a week or more[^3] |
| Meta Ads | Refreshed every 15 minutes | Until 28 days after being reported[^4] |
| Google Ads | Conversions are not available instantly;[^5] imported ones take up to three hours under last-click attribution and can take longer under other models[^6] | For as long as the [conversion window](doc:google-ads/use/attribution), because a sale is added to the date of the ad that was clicked[^6] |

Google Ads changes for much longer than site data, since a click today can earn a sale weeks from now, and the sale is added to the day of the ad. Last week's cost per sale therefore usually looks worse than it will in the end. Meta dates sales on your site [by when they happened](doc:concepts/tracking/conversion-mismatch#line-up-the-dates-before-comparing-days), so its past days move less.

## Reload the recent days on every run

Loading yesterday once and moving on keeps whatever happened to be there that morning. Instead, reload a trailing window each time and **replace** those days rather than adding to them. Take the length from the table: three days for the GA4 export, 28 for Meta, the full conversion window for Google Ads.

Replacing whole days makes the job safe to repeat, so a failed run can simply be started again. In dbt, the microbatch strategy does this: each batch covers one period and gives the same result however often it runs, and `lookback` sets how many earlier batches to redo.[^8]

Keep a copy of any figure you have published, with the date you took it. When someone asks why March has changed, you can show the difference instead of guessing.

## Test for complete, not only for present

A job that finishes without an error can still have loaded half a day. Microsoft's reporting service, for one, returns whatever it has processed so far and counts the request as a success. The only hint is a "Potential Incomplete Data" line in the report's header, which a script that skips to the rows never reads. Set `ReturnOnlyCompleteData` to true and the service returns an error instead.[^3]

Three checks catch most of it:

1. **Age.** Is the newest row as recent as it should be? dbt can warn at one age and fail at another. Its shortcut of reading table metadata is not reliable for BigQuery sources with a wildcard name such as `events_*`, which is how the GA4 export is usually defined, so give it a timestamp column to query.[^9]
2. **Volume.** Compare the day's row count with the same weekday in recent weeks, not with the day before.
3. **Hours.** Count rows by hour. A day that stops at 4 p.m. passes the first two tests on a quiet site.

## Show the age on the dashboard

Print "Data through December 19" beside the charts, and draw days that can still change in a lighter color, or leave them out. A falling line at the right-hand edge of a chart is the commonest false alarm in reporting. It costs less to prevent than to explain.

Do not pay for speed nobody uses. If budgets are reviewed on Mondays, a load that is complete and correct on Monday morning beats an hourly one that is always partly wrong.
