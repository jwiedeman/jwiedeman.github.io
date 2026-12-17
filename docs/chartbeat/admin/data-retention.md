---
title: Data retention
summary: Advanced Queries keeps 13 months of data and the Historical dashboard shows the previous 12 calendar months; Chartbeat deletes masked IP addresses within two hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/210286377-FAQ-Advanced-Queries-data-retention-policy
  - https://help.chartbeat.com/hc/en-us/articles/5176921482267-April-2022-Expanding-the-number-of-viewable-months-in-Historical-Dashboards
  - https://help.chartbeat.com/hc/en-us/articles/360003889873-Chartbeat-the-GDPR
  - https://help.chartbeat.com/hc/en-us/articles/45757319248155-Plans-products-features-2025-and-later
  - https://help.chartbeat.com/hc/en-us/articles/360017557854-Plans-products-features-legacy
  - https://help.chartbeat.com/hc/en-us/articles/52386110602907-Snowflake-Data-Sharing
---

| Data | Kept |
|---|---|
| Advanced Queries | [[fact:chartbeat#aq_retention]], under Chartbeat's service agreements |
| Historical dashboard | [[fact:chartbeat#historical_lookback]] (three months before April 2022) |
| Cohorts benchmarking | 13 months of history |
| Masked IP addresses | Deleted within two hours |

These limits are not settings you can change. Chartbeat also does not show the date your data starts for each site.

## Keeping data longer

Export what you need before it ages out:

- **Advanced Queries API** for scheduled pulls of historical metrics.
- **Datastream**, an add-on that sends the raw interaction data to your own warehouse.
- **Snowflake data sharing**, for customers on Snowflake.

Sites without Advanced Queries before September 2021 lost history from before that date in a 2021 data migration.
