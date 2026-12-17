---
title: Limits
summary: What GA4 allows in the free version and in Analytics 360, covering collection, configuration, reporting, export and APIs.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9267744
  - https://support.google.com/analytics/answer/12229528
  - https://support.google.com/analytics/answer/11202874
  - https://support.google.com/analytics/answer/10075209
  - https://support.google.com/analytics/answer/13051316
  - https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
order: 2
---

GA4 does not show an error on your page when you pass a limit. The extra data is simply missing.

## Collection

| | Free | 360 |
|---|---|---|
| Different event names, web | No limit | No limit |
| Different event names, apps | 500 per user | 2,000 per user |
| Parameters per event | [[fact:google-analytics#params_per_event]] | 100 |
| Event and parameter name | [[fact:google-analytics#event_name_length]] | The same |
| Parameter value | [[fact:google-analytics#param_value_length]] | 500 characters |
| `page_title` | 300 characters | 500 characters |
| `page_referrer` | 420 characters | 500 characters |
| `page_location` | 1,000 characters | The same |
| User properties | [[fact:google-analytics#user_properties]] per property | 100 |
| User property name, value | 24 and 36 characters | The same |
| User-ID | 256 characters | The same |
| Products in one event | 200 | 200 |
| Events per user per day, from tags | 100,000 | Not stated |
| Sessions per user per day | 2,000 | Not stated |

Long addresses with tracking codes can pass 1,000 characters. Encoded characters count at their encoded length.

## Configuration, per property

| | Free | 360 |
|---|---|---|
| Event-scoped custom dimensions | [[fact:google-analytics#event_dimensions]] | 125 |
| User-scoped custom dimensions | [[fact:google-analytics#user_properties]] | 100 |
| Item-scoped custom dimensions | [[fact:google-analytics#item_dimensions]] | 25 |
| Custom metrics | [[fact:google-analytics#custom_metrics]] | 125 |
| Calculated metrics | [[fact:google-analytics#calculated_metrics]] | 50 |
| Key events | [[fact:google-analytics#key_events_limit]] | 50 |
| Audiences | [[fact:google-analytics#audiences_limit]] | 400 |
| Custom channel groups | 2 | 5 |
| Data filters | 10 | Not stated |
| Google Ads links | 400 | 400 |

## Reporting

| | Free | 360 |
|---|---|---|
| Detailed data kept | [[fact:google-analytics#retention_max]] | 50 months |
| Events per exploration before sampling | [[fact:google-analytics#sampling_limit]] | 1 billion |
| Rows per export | 100,000 | Larger unsampled exports |
| Data from earlier today | 2 to 6 hours late | About 1 hour late |

## Export and APIs

| | Free | 360 |
|---|---|---|
| BigQuery daily export | [[fact:google-analytics#bigquery_daily_limit]] a day | 20 billion a day |
| BigQuery streaming export | No limit | No limit |
| Data API tokens per day | 200,000 | 2,000,000 |
| Data API tokens per hour | 40,000 | 400,000 |
| Data API tokens per hour, per project | 14,000 | 140,000 |
| Data API requests at once | 10 | 50 |
| Data import uploads | 120 a day | 120 a day |
| Data import storage | 10 GB | 1 TB |

Most Data API requests cost 10 tokens or fewer. Long date ranges and page-level dimensions cost more. This is why a busy Looker Studio dashboard shows a quota error: everyone viewing it spends from the same allowance.

Measurement Protocol limits are on [its own page](doc:google-analytics/setup/measurement-protocol).
