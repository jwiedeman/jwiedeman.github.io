---
title: Query the export
summary: SQL for the questions people ask first of the GA4 BigQuery tables, covering users, sessions, parameters, traffic sources and orders, plus how to keep queries cheap.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/7029846
  - https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
  - https://support.google.com/analytics/answer/9358801
order: 6
---

[Link BigQuery](doc:google-analytics/setup/bigquery-export) first. In every query below, replace `my-project.analytics_123456789` with your project and dataset. To practise without your own data, use Google's public sample, `bigquery-public-data.ga4_obfuscated_sample_ecommerce`, with dates from November 2020 to January 2021.

These queries follow Google's published schema. They were not run against a live export when this page was written.

## How a table is shaped

One row is one event. Parameters are a list inside the row, so you pull one out with `UNNEST`:

```sql
SELECT
  event_name,
  (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'page_location') AS page
FROM `my-project.analytics_123456789.events_20261201`
LIMIT 100;
```

Each value is stored in one typed column: `string_value`, `int_value` or `double_value`. If you get nothing back, look in the others.

| Column | Holds |
|---|---|
| `event_timestamp` | Time in microseconds, UTC |
| `event_date` | Day in the property's time zone |
| `user_pseudo_id` | The browser or app ID |
| `user_id` | Your own ID, if sent |
| `ga_session_id` (a parameter) | Session number; unique only together with the user |
| `traffic_source` | How the **user** first arrived, not this visit |
| `session_traffic_source_last_click` | How the **session** arrived |
| `collected_traffic_source` | The raw tags seen on the event |
| `ecommerce`, `items` | Order totals and products |

Reading `traffic_source` as the source of the visit is the most common error.

## Users, sessions and views by day

```sql
SELECT
  event_date,
  COUNT(DISTINCT IF(is_active_user, user_pseudo_id, NULL)) AS active_users,
  COUNT(DISTINCT CONCAT(
    user_pseudo_id, '-',
    CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING)
  )) AS sessions,
  COUNTIF(event_name = 'page_view') AS views
FROM `my-project.analytics_123456789.events_*`
WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
GROUP BY event_date
ORDER BY event_date;
```

A visit that crosses midnight is counted on both days, so do not add the rows up. Remove `event_date` to get a total.

## Sessions by source

```sql
SELECT
  session_traffic_source_last_click.cross_channel_campaign.source AS source,
  session_traffic_source_last_click.cross_channel_campaign.medium AS medium,
  COUNT(DISTINCT CONCAT(
    user_pseudo_id, '-',
    CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING)
  )) AS sessions
FROM `my-project.analytics_123456789.events_*`
WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
GROUP BY source, medium
ORDER BY sessions DESC;
```

## Orders without duplicates

```sql
WITH orders AS (
  SELECT
    ecommerce.transaction_id AS order_id,
    MIN(event_date) AS order_date,
    MAX(ecommerce.purchase_revenue) AS revenue
  FROM `my-project.analytics_123456789.events_*`
  WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
    AND event_name = 'purchase'
    AND ecommerce.transaction_id IS NOT NULL
  GROUP BY order_id
)
SELECT order_date, COUNT(*) AS orders, SUM(revenue) AS revenue
FROM orders
GROUP BY order_date
ORDER BY order_date;
```

`purchase_revenue_in_usd` exists too, for sites that sell in several currencies.

## Products sold

```sql
SELECT
  item.item_id,
  ANY_VALUE(item.item_name) AS item_name,
  SUM(item.quantity) AS units,
  SUM(item.item_revenue) AS revenue
FROM `my-project.analytics_123456789.events_*`, UNNEST(items) AS item
WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
  AND event_name = 'purchase'
GROUP BY item.item_id
ORDER BY revenue DESC;
```

## Keep the bill small

BigQuery charges for what a query reads, not what it returns.

- Always filter `_TABLE_SUFFIX`. Without it the query reads your entire history.
- Name your columns. `SELECT *` reads all of them, and `LIMIT` does not reduce the cost.
- For dashboards, schedule one query that writes a small daily table, and point the dashboard at that.

## It will not match the reports

The export has no modeling and counts exactly, where reports estimate. A difference of a few percent is normal. [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) explains larger ones.
