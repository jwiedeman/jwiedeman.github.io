---
title: Data retention
summary: Chartbeat keeps 13 months of history as standard and up to 24 months in Data Lab; it deletes masked IP addresses within two hours, and Datastream lets you keep the raw data yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://chartbeat.com/product/dashboards/
    quotes:
      - "Chartbeat guarantees 13 months of historical data as standard."
  - url: https://chartbeat.com/datastream/
    quotes:
      - "Analyze up to 24 months of historical data for long-term investigation and historical comparisons."
      - "Chartbeat sets up and delivers data to your data warehouse or allows you to seamlessly access it via Snowflake Data Sharing, so you can use it as you wish and own it in perpetuity."
  - url: https://chartbeat.com/data-protection/
    quotes:
      - "We then delete masked IP addresses from our systems within two hours of receipt."
  - url: https://docs.chartbeat.com/cbp/api/historical-api/getting-started-with-our-historical-api
    quotes:
      - "Recurring queries are only submitted once, but they continue to generate new reports for every calendar day, week, or month."
  - url: https://docs.chartbeat.com/datastream/getting-started/how-it-works
    quotes:
      - "File Format: CSV, one row per Chartbeat-logged page session-expired page view"
      - "Files are created every minute"
      - "streamed to your Amazon S3 or Google Cloud Storage bucket or via our Snowflake data sharing option"
  - url: https://chartbeat.com/apiterms/
    quotes:
      - "Customer must delete all API Data within thirty (30) days"
      - "only for internal business purposes"
  - url: https://chartbeat.com/privacy
    quotes:
      - "we will take reasonable steps to return or irretrievably delete all personal data processed on behalf of our customers when it is no longer required"
---

Chartbeat keeps [[fact:chartbeat#history_kept]] of history on every plan.[^1] Data Lab goes back up to 24 months.[^2]

| Data | Kept |
|---|---|
| Historical data, all plans | [[fact:chartbeat#history_kept]][^1] |
| Data Lab | Up to 24 months[^2] |
| Datastream | As long as you like, in your own storage[^2] |
| Masked IP addresses | Deleted within two hours[^3] |

Thirteen months is enough to compare a month with the same month last year, and no more. A two-year trend needs an export that started before the older data expired.

## Keep data longer

- **Recurring historical queries.** Submit one query and it produces a new report each day, week or month.[^4] This suits totals per article, section or author. See [the historical API](doc:chartbeat/reference/apis#historical-queries).
- **Datastream.** Raw data sent to your Amazon S3 or Google Cloud Storage bucket, or shared through Snowflake. The bucket gets files every minute, with one row per finished pageview.[^5] It belongs to a paid [suite](doc:chartbeat/admin/plans).

The two carry different rights. Chartbeat describes Datastream data as yours to own in perpetuity.[^2] Its API terms allow data pulled from the APIs for internal use only, and require you to delete it within 30 days after your API access ends.[^6] If you are building an archive to outlast the contract, settle that in writing.

## When the contract ends

Chartbeat's privacy notice says it takes reasonable steps to return or delete personal data processed for customers once it is no longer needed under the terms. It gives no number of days.[^7]
