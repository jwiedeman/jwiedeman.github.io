---
title: Analytics 360 (Premium)
summary: The paid version, sold as Premium from 2011 and as Analytics 360 from 2016. It had higher limits, raw data in BigQuery and a service agreement.
status: proven
checked: 2026-12-23
sources:
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "UA Properties for up to 10 million Hits per UA Property per month"
  - url: https://support.google.com/analytics/answer/1070983
    quotes:
      - "For Analytics 360 accounts, this limit is extended to 2 billion hits per month."
      - "Processing latency is 24-48 hours."
      - "Google Analytics 360 is a paid service that includes a Service Level Agreement (SLA)"
  - url: https://support.google.com/analytics/answer/2709828
    quotes:
      - "360 accounts have 200 indices"
  - url: https://support.google.com/analytics/answer/2637192
    quotes:
      - "Analytics Standard: 500k sessions at the property level"
      - "Analytics 360: 100M sessions at the view level"
  - url: https://support.google.com/analytics/answer/1009671
    quotes:
      - "Daily processed tables store a maximum of 50,000 rows for standard Analytics and 1,000,000 rows for Google Analytics 360."
      - "For 360 clients using Custom Tables"
      - "If you are a Google Analytics 360 user, you can export the report as an Unsampled Report"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Google Analytics 360 customers can also export to BigQuery"
      - "Daily BigQuery Export of data provided by linked Google advertising products: Google Ads, Search Ads 360, Display Video 360"
      - "Universal Analytics 360 properties with a current 360 order (Google Analytics 4 or Universal Analytics) received a one-time processing extension ending on July 1, 2024."
      - "Already exported data remains available in BigQuery."
      - "BigQuery export and backfill of historical data from Universal Analytics 360 properties can only be requested up to and including June 30, 2024."
  - url: https://analytics.googleblog.com/2014/05/google-analytics-premium-launches.html
    quotes:
      - "Today we're launching Roll-Up Reporting in Google Analytics Premium"
  - url: https://analytics.googleblog.com/2011/09/introducing-google-analytics-premium.html
    quotes:
      - "September 29, 2011"
      - "available for a fixed annual fee in the United States, Canada, and the UK"
  - url: https://blog.google/products/marketingplatform/360/introducing-google-analytics-360-suite/
    quotes:
      - "Introducing the Google Analytics 360 suite"
      - "Mar 15, 2016"
      - "Google Analytics 360 (formerly known as GA Premium)"
  - url: https://cloud.google.com/bigquery/docs/create-machine-learning-model
    quotes:
      - "totals.transactions: the total number of ecommerce transactions within the session."
      - "totals.pageviews: the total number of page views within the session."
      - "These tables are sharded by date"
  - url: https://support.google.com/analytics/answer/2731565
    quotes:
      - "Sessions is not incremented in cases where a session only consists of non-interaction events."
  - url: https://support.google.com/analytics/answer/7029846
    quotes:
      - "a table named events_YYYYMMDD is created each day if the Daily export option is enabled"
      - "Each column in the events_YYYYMMDD table represents an event-specific parameter."
  - url: https://support.google.com/analytics/answer/3437618
    quotes:
      - "This feature is only available in Analytics 360"
      - "You can export session and hit data from a Google Analytics 360 account to BigQuery"
      - "Can link 1 view per property (exports all data in that view)"
      - "Dataset: for each linked view, 1 dataset named the same as the view"
      - "ga_sessions_YYYYMMDD Full daily import"
      - "Each row in a BigQuery table represents a session"
  - url: https://support.google.com/analytics/answer/4419694
    quotes:
      - "SUM(totals.visits) AS visits"
---
| | Standard | 360 |
|---|---|---|
| Hits per property per month | [[fact:universal-analytics#hits_per_month]][^1] | Up to 2 billion[^2] |
| Processing time | 24 to 48 hours[^2] | Covered by a [service agreement](doc:universal-analytics/reference/limits#collection)[^2] |
| Custom dimensions and metrics | [[fact:universal-analytics#custom_dimensions]] each | 200 each[^3] |
| Sampling of custom queries | Above [[fact:universal-analytics#sampling_threshold]] | Above 100 million sessions[^4] |
| Rows per daily table | 50,000 | 1,000,000[^5] |
| Unsampled reports, custom tables | No | Yes[^5] |
| BigQuery export | No | Yes[^13] |
| Roll-up of several properties | No | Yes, from May 2014[^7] |
| Display & Video 360 and Search Ads 360 data in the export | No | Yes[^6] |
| Payment | Free[^1] | A yearly fee[^8] |

Google announced Premium on 29 September 2011 and described the price only as a fixed annual fee.[^8] We could not confirm a figure from Google. The name Analytics 360 came with the Analytics 360 Suite in March 2016.[^9]

The per-session and per-day limits are in [Limits](doc:universal-analytics/reference/limits#collection).

## The BigQuery export

Data exported before the shutdown still exists, because it was copied into the customer's own Google Cloud project.[^6] This export was a 360 feature, so standard properties never had one.[^13] If your company had 360, look for a dataset containing tables named `ga_sessions_YYYYMMDD`.[^13] The dataset has the same name as the view it came from. Only one view per property could be linked, so the data has that view's [filters](doc:universal-analytics/setup/views-and-filters) applied.[^13]

- One row is one **session**, and it also holds the single hits.[^13] Fields such as `totals.pageviews` add up the whole session.[^10]
- GA4's export is different: it is built from events, in tables named `events_YYYYMMDD`.[^12] Old queries do not work on it.

The query below has not been run against a real export. Replace `123456789` with the name of your dataset.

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

The reports did not count a session that had only non-interaction events.[^11] Google's sample queries count sessions by adding up `totals.visits`,[^14] as above. `COUNT(*)` counts every row instead.

Check whether the dataset has an expiry date or an owner who has left. Nobody can export it again.[^6]

## How it ended

360 properties with a current order had a year longer than the rest, until [[fact:universal-analytics#final_stop]].[^6] Several features were switched off early, between January and March 2024. See [Shutdown](doc:universal-analytics/history/shutdown). Analytics 360 is still sold, for [GA4](doc:google-analytics) properties.
