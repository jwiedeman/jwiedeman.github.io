---
title: Query the BigQuery export with SQL
summary: SQL for the questions people ask first of the GA4 BigQuery tables, covering users, sessions, parameters, traffic sources and orders, plus how to keep queries cheap.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/7029846
    quotes:
      - "a single dataset named \"analytics_<property_id>\" is added to your BigQuery project"
      - "The time (in microseconds, UTC) when the event was received by Google Analytics."
      - "The date when the event was logged (YYYYMMDD format in the registered timezone of your app)."
      - "The pseudonymous id (e.g., app instance ID) for the user."
      - "The unique ID assigned to a user."
      - "If the event parameter is represented by a string, such as a URL or campaign name, it is populated in this field."
      - "If the event parameter is represented by an integer, it is populated in this field."
      - "The traffic_source RECORD contains information about the traffic source that first acquired the user."
      - "contains the last-click attributed session traffic source data across Google ads and manual contexts, where available"
      - "The collected_traffic_source RECORD contains the traffic source data that was present within the events that were collected."
      - "This field is only populated in the daily tables (events_YYYYMMDD)."
      - "Purchase revenue of this event, represented in local currency with standard unit."
      - "Purchase revenue of this event, represented in USD with standard unit."
      - "The transaction ID of the ecommerce transaction."
      - "The revenue of this item, calculated as price * quantity. It is populated for purchase events only"
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "you would be double counting the sessions that span across multiple days"
      - "limit your query to events where is_active_user is true"
      - "None of the modeled data is available in the BigQuery event export."
      - "In BigQuery, since you have access to the granular data, you can calculate the exact cardinality for these metrics."
  - url: https://support.google.com/analytics/answer/9191807
    quotes:
      - "consider joining the user_id or user_pseudo_id with the session_id to get a unique identifier for each session"
      - "you notice 1,463 sessions in your reports and 1,501 sessions in BigQuery"
  - url: https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset
    quotes:
      - "for three months from 2020-11-01 to 2021-01-31"
      - "Certain fields will contain placeholder values"
      - "bigquery-public-data.ga4_obfuscated_sample_ecommerce.events_*"
  - url: https://docs.cloud.google.com/bigquery/docs/best-practices-costs
    quotes:
      - "You are billed for reading all bytes in the entire table as indicated by the query, even though the query returns only a subset."
      - "you can use table preview options to view data at no charge"
      - "Querying the smaller destination table reduces the amount of data that is read and lowers costs."
      - "If the number of estimated bytes is beyond the limit, then the query fails without incurring a charge."
  - url: https://docs.cloud.google.com/bigquery/docs/querying-wildcard-tables
    quotes:
      - "Using _TABLE_SUFFIX can greatly reduce the number of bytes scanned, which helps reduce the cost of running your queries."
  - url: https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute
    quotes:
      - "Control projection by querying only the columns that you need"
  - url: https://owox.com/blog/articles/duplicate-transactions-in-google-analytics
    quotes:
      - "OR transaction_id IN ('', '(not set)')"
      - "it does not change the raw events in the BigQuery export"
order: 6
---

[Link BigQuery](doc:google-analytics/setup/bigquery-export) first. In every query below, replace `my-project.analytics_123456789` with your project and dataset; the number is your property ID.[^1]

To practice without your own data, use Google's public sample, `bigquery-public-data.ga4_obfuscated_sample_ecommerce`. It covers November 2020 to January 2021, and some fields hold placeholders.[^4]

For the sample, change `events_20261201` to `events_20201201` and use `'20201201'` through `'20201207'` for the wildcard queries. Start with the page URL query. The sample may lack columns that Google added later, so check its schema before trying examples that use `is_active_user` or `session_traffic_source_last_click`.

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

Each value is stored in one column that fits its type: `string_value`, `int_value` or `double_value`. If you get nothing back, look in the others. The main columns:[^1]

| Column | Holds |
|---|---|
| `event_timestamp` | Time in microseconds, UTC |
| `event_date` | Day in the property's time zone |
| `user_pseudo_id` | The browser or app ID |
| `user_id` | Your own ID, if sent |
| `is_active_user` | Whether the user counts as active that day. Filled in the daily tables only |
| `traffic_source` | How the **user** first arrived, not this visit |
| `session_traffic_source_last_click` | How the **session** arrived |
| `collected_traffic_source` | The raw tags seen on the event |
| `ecommerce`, `items` | Order totals and products |

Reading `traffic_source` as the source of the visit is an easy mistake to make. The session number is a parameter, `ga_session_id`, and is unique only together with the user.[^3]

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

GA4 reports show active users, so the first count includes only IDs flagged by `is_active_user`.[^2] The session count requires both a user ID from `user_pseudo_id` and a session ID. The views column counts only `page_view` events, including those without IDs.

For a single total, remove `event_date,` from the select list and both the `GROUP BY` and `ORDER BY` lines. Keep the date filter. A session with one page view before midnight and one after contributes one session to each daily row, so do not add the rows up.[^2] Across the full period it contributes one session and two views.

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
    TRIM(ecommerce.transaction_id) AS order_id,
    MIN(event_date) AS order_date,
    COUNT(*) AS copies,
    COUNT(DISTINCT ecommerce.purchase_revenue) AS distinct_amounts,
    MAX(ecommerce.purchase_revenue) AS amount
  FROM `my-project.analytics_123456789.events_*`
  WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
    AND event_name = 'purchase'
    AND TRIM(ecommerce.transaction_id) NOT IN ('', '(not set)')
  GROUP BY order_id
)
SELECT
  order_date,
  COUNT(*) AS orders,
  COUNTIF(copies > 1) AS repeated_ids,
  COUNTIF(distinct_amounts != 1) AS unresolved_ids,
  SUM(IF(distinct_amounts = 1, amount, NULL)) AS resolved_revenue
FROM orders
GROUP BY order_date
ORDER BY order_date;
```

GA4 removes repeated orders in its reports, not in the export. The query also leaves out purchases with no ID, which can be empty or hold the text `(not set)`. Otherwise they would all merge into one order. Both points come from OWOX, a third-party analytics vendor.[^8]

Use this query for one currency and one set of unique order IDs. If two stores both issue order `1042`, run them separately or include the store in the grouping key. For multiple currencies, replace both occurrences of `purchase_revenue` with `purchase_revenue_in_usd`.[^1]

### Check the result against your orders

The query assigns each ID to the earliest date in the selected range. For each ID it counts how many different amounts were recorded, ignoring missing ones, and adds the amount to revenue only if there is exactly one. A missing amount on one copy is fine if the other copies agree.

| ID | Amounts recorded on the same day | Included in resolved revenue |
|---|---|---|
| A | 80, 80 | 80 |
| B | 40, 55 | Excluded pending review |
| C | Missing | Excluded pending review |
| D | 25 | 25 |

Expect four orders, two repeated IDs, two unresolved IDs and 105 in resolved revenue. To find the orders to review, keep the `WITH orders AS (...)` block and replace the final query with `SELECT * FROM orders WHERE distinct_amounts != 1;`. Check those IDs against the shop before using the revenue total.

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

This query counts every purchase row. A repeated order can inflate both units and revenue. If the order query finds repeats, resolve them before expanding the item lists. Also check for missing item IDs, since grouping on the ID alone puts all null IDs in one row.

## Keep the bill small

With on-demand pricing, BigQuery charges for what a query reads, not what it returns.[^5]

- Always filter `_TABLE_SUFFIX`.[^6] Without it the query reads every day you have exported.
- Name your columns, because `SELECT *` reads all of them.[^7] `LIMIT` does not reduce the cost unless the table is clustered. To look at a few rows, use the free **Preview** tab.[^5]
- Set **Maximum bytes billed** in the query settings. A query that would go over it fails without a charge.[^5]
- For dashboards, schedule one query that writes a small daily table, and point the dashboard at that.[^5]

## It will not match the reports

The export has no modeling and counts exactly, where reports estimate.[^2] In Google's own example, reports show 1,463 sessions and BigQuery 1,501.[^3] [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) explains larger gaps.
