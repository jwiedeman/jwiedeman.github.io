---
title: Limits
summary: What GA4 allows in the free version and in Analytics 360, covering collection, configuration, reporting, export and APIs.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9267744
    quotes:
      - "Google Analytics doesn't log events, event parameters, and user properties that exceed the following limits."
      - "There is not limit on the number of distinctly named events for web data streams."
      - "Distinct sessions per user per day 2000"
      - "Conversions per user per day 10,000"
      - "Events per user per day* 100,000"
      - "This limit is for tag or SDK event collection. Server-to-server requests are different."
      - "Length of event name 40 characters."
      - "Event parameters per event 25 event parameters"
      - "Length of event parameter name 40 characters"
      - "Length of event parameter value 100 characters"
      - "User properties 25 per property"
      - "Length of user property names 24 characters"
      - "Length of user property values 36 characters"
      - "Length of User-ID values 256 characters"
      - "you can include up to 27 item-level custom parameters in an ecommerce event"
      - "You can increase certain limits (but not event/parameter character limits)"
      - "The encoded URL character length is used when counting character limits."
  - url: https://support.google.com/analytics/answer/11202874
    quotes:
      - "25 per event 100 per event"
      - "25 per property 100 per property"
      - "2000 per app user"
      - "500 characters (including the page_title and page_referrer parameters)"
      - "the page_title parameter must be 300 characters or fewer"
      - "the page_referrer parameter must be 420 characters or fewer"
      - "the page_location parameter must be 1,000 characters or fewer"
      - "Key events 30 50"
      - "Audiences 100 400"
      - "Saved comparisons 50 200"
      - "Saved segments 50 200"
      - "1000 shared per property"
      - "10M events per query 1B events per query"
      - "20K daily unsampled data tokens, 5K tokens max per query"
      - "Options: 2, 14, 26, 38, and 50 months"
      - "Manual uploads: 120 uploads per day per property"
      - "Storage limit: 10 GB per property"
      - "Storage limit: 1 TB per property"
      - "Daily export: 1 M events"
      - "Streaming export: unlimited"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "The items array can include up to 200 elements."
  - url: https://support.google.com/analytics/answer/10075209
    quotes:
      - "User-scoped custom dimensions 25 100"
      - "Event-scoped custom dimensions 50 125"
      - "Item-scoped custom dimensions 10 25"
      - "Custom metrics 50 125"
      - "Calculated metrics 5 50"
  - url: https://support.google.com/analytics/answer/13051316
    quotes:
      - "Number of channels within each group 50 50"
      - "2 (in addition to the pre-defined channel group) 5 (in addition to the pre-defined channel group)"
  - url: https://support.google.com/analytics/answer/10104470
    quotes:
      - "You can create up to 10 data filters per property."
  - url: https://support.google.com/analytics/answer/9379420
    quotes:
      - "You can create up to 400 links per property."
  - url: https://support.google.com/analytics/answer/12229528
    quotes:
      - "Google Analytics doesn't allow you to configure an item once the limit for that item is reached."
      - "100,000 rows for reports and explorations"
      - "10,000,000 cells for unsampled explorations"
      - "Custom insights 50"
      - "200 created per user 500 shared"
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Standard intraday 2-6 hours"
      - "360 intraday About 1 hour"
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "Standard properties: up to 1M events per day, with filtering options to stay under limit"
      - "360 properties: up to 20B events per day"
      - "No volume limits"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
    quotes:
      - "Core Tokens Per Property Per Day 200,000 2,000,000"
      - "Core Tokens Per Property Per Hour 40,000 400,000"
      - "Core Tokens Per Project Per Property Per Hour 14,000 140,000"
      - "Core Concurrent Requests Per Property 10 50"
      - "While most requests will charge 10 or fewer tokens"
      - "All requests consume property quotas."
      - "Querying over longer date periods."
      - "Dimensions with high cardinality (many unique values, such as pagePath, custom dimensions) can significantly increase token cost."
      - "Each request consumes only one kind of quota."
  - url: https://support.google.com/analytics/answer/10071301
    quotes:
      - "1 GB across all import sources"
      - "Import source size 1GB"
order: 2
---

GA4 treats the two kinds of limit differently. In Admin, it refuses to create one more audience or key event.[^8] In collection there is no such stop: it does not log what goes over.[^1]

"Not stated" means Google gives no separate figure for 360.

## Collection

| | Free[^1] | 360[^2] |
|---|---|---|
| Different event names, web | No limit | No limit |
| Different event names, apps | 500 per app user | 2,000 per app user |
| Parameters per event | [[fact:google-analytics#params_per_event]] | 100 |
| Event and parameter name | [[fact:google-analytics#event_name_length]] | The same[^1] |
| Parameter value | [[fact:google-analytics#param_value_length]] | 500 characters |
| `page_title` | 300 characters | 500 characters |
| `page_referrer` | 420 characters | 500 characters |
| `page_location` | 1,000 characters | The same |
| User properties | [[fact:google-analytics#user_properties]] per property | 100 |
| User property name, value | 24 and 36 characters | Not stated |
| User-ID | 256 characters | Not stated |
| Products in one event[^3] | 200 | Not stated |
| Custom parameters per product | 27 | Not stated |
| Events per user per day, from tags or the app SDK | 100,000 | Not stated |
| Conversions per user per day | 10,000 | Not stated |
| Sessions per user per day | 2,000 | Not stated |

Long addresses with tracking codes can pass 1,000 characters. Encoded characters count at their encoded length.[^1]

## Configuration, per property

| | Free | 360 |
|---|---|---|
| Event-scoped custom dimensions[^4] | [[fact:google-analytics#event_dimensions]] | 125 |
| User-scoped custom dimensions[^4] | 25 | 100 |
| Item-scoped custom dimensions[^4] | [[fact:google-analytics#item_dimensions]] | 25 |
| Custom metrics[^4] | [[fact:google-analytics#custom_metrics]] | 125 |
| Calculated metrics[^4] | [[fact:google-analytics#calculated_metrics]] | 50 |
| Key events[^2] | [[fact:google-analytics#key_events_limit]] | 50 |
| Audiences[^2] | [[fact:google-analytics#audiences_limit]] | 400 |
| Saved segments[^2] | 50 | 200 |
| Saved comparisons[^2] | 50 | 200 |
| Custom insights[^8] | 50 | Not stated |
| Custom channel groups[^5] | 2 | 5 |
| Data filters[^6] | 10 | Not stated |
| Google Ads links[^7] | 400 | Not stated |

## Reporting

| | Free | 360 |
|---|---|---|
| Detailed data kept[^2] | [[fact:google-analytics#retention_max]] | 50 months |
| Events per exploration before sampling[^2] | [[fact:google-analytics#sampling_limit]] | 1 billion |
| Explorations[^2] | 200 per user, 500 shared per property | 200 per user, 1,000 shared per property |
| Rows per export[^8] | 100,000 | 10 million cells in an unsampled exploration |
| Intraday data, the first figures to reach reports[^9] | 2 to 6 hours late | About 1 hour late |

## Export and APIs

| | Free | 360 |
|---|---|---|
| BigQuery daily export[^10] | [[fact:google-analytics#bigquery_daily_limit]] a day | 20 billion a day |
| BigQuery streaming export[^10] | No limit | No limit |
| Data API tokens per day[^11] | 200,000 | 2,000,000 |
| Data API tokens per hour[^11] | 40,000 | 400,000 |
| Data API tokens per hour, per project[^11] | 14,000 | 140,000 |
| Data API requests at once[^11] | 10 | 50 |
| Data import, manual uploads[^2] | 120 a day | 120 a day |
| Data import storage[^2] | 10 GB | 1 TB |

A single import file can be 1 GB. Campaign, item and custom event data are also limited to 1 GB each.[^12]

The Data API figures are for ordinary reports. Realtime and funnel requests each have an allowance of the same size.[^11]

Most requests cost 10 tokens or fewer. Long date ranges and dimensions with many values, such as page paths, cost more. The allowance belongs to the property, so every dashboard and script that reads it through the API spends from the same one.[^11]

### Estimate the cost of a dashboard refresh

Suppose the [Data API response](doc:google-analytics/reference/apis#read-a-report) shows that one report uses eight tokens. A dashboard with six such reports costs 48 tokens per refresh. If ten people each refresh it every five minutes, the dashboard makes 720 requests in an hour and consumes 5,760 tokens, assuming the cost stays constant.[^11]

If all ten people can use the same result, refreshing once every five minutes and sharing the result reduces that to 72 requests and 576 tokens. Keep results separate when users have different permissions or report filters.

Check both the project and property allowances. Other projects reading the same property can consume the property allowance even when your project has room left.[^11]

Measurement Protocol limits are on [its own page](doc:google-analytics/setup/measurement-protocol).
