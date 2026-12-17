---
title: Data feeds
summary: Data feeds deliver every hit with raw and processed columns to your cloud storage each hour or day, and need filtering before their totals match Workspace.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/data-feed-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/create-feed.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/data-feeds-best-practices.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/df-faq.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-contents.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-reference.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
order: 4
---

A data feed is Adobe Analytics' raw export: one row per hit, with hundreds of columns, delivered to storage you own. It is the way to put Analytics data in a warehouse, join it to other data, or keep it longer than your [retention period](doc:adobe-analytics/admin/data-retention).

## Set one up

1. Create a bucket and an account for Adobe in Amazon S3, Google Cloud Storage or Azure (RBAC or SAS). Legacy FTP and SFTP still exist but Adobe does not recommend them.
2. In Analytics, open **Admin → Data feeds** and create a feed. You need to be a product admin or have the data feeds permission.
3. Choose the report suite, the columns (or a column template), the frequency (**Hourly** or **Daily**), compression (gzip or zip), and **Multiple files**, which splits output into 2 GB uncompressed chunks.
4. Set a start date. A date in the past backfills history; **Continuous feed** keeps it running.

Each delivery contains the data files (`hit_data.tsv`), lookup files (browsers, event IDs, countries and more) and a manifest named `[rsid]_[YYYY-mm-dd].txt`, which arrives last. Do not load a delivery until its manifest is there. There is no delivery guarantee unless your contract has one; feeds usually arrive within hours and occasionally take 12 or more.

## Read the columns

Most variables come twice. The plain column (`evar1`, `pagename`) is what the browser sent. The `post_` column (`post_evar1`, `post_pagename`) is the value after processing rules, VISTA and persistence. Reports use `post_` columns; use them unless you are debugging collection.

| To count | Use |
|---|---|
| Page views | Rows with a value in `post_pagename` or `post_page_url` |
| Visits | Distinct `post_visid_high` + `post_visid_low` + `visit_num` + `visit_start_time_gmt` |
| Visitors | Distinct `post_visid_high` + `post_visid_low` |
| Custom, download, exit links | `post_page_event` = 100, 101, 102 |
| Events | IDs in `post_event_list`, looked up in `event.tsv`. For example, `1` is purchase and `200` is event1 |
| Orders and revenue | Rows with purchase in `post_event_list` and `duplicate_purchase = 0`; parse `post_product_list`, which uses the products string format and the report suite currency |
| Time spent | Order hits by visit and `visit_page_num`, then subtract consecutive `post_cust_hit_time` values |

## Rows Workspace leaves out

Feeds contain hits that reports exclude. Filter them before comparing totals:

- `exclude_hit` other than 0
- `customer_perspective` other than 0 (mobile background hits), unless your virtual report suite includes them
- `hit_source` 5, 7, 8 or 9 (Data Sources)

Hits removed by bot rules are not in feeds at all.

## Plan for duplicates

Adobe may send a file or hit more than once. Make your load idempotent, keyed on `hitid_high` + `hitid_low` (adding `visit_num` and `visit_page_num` if those repeat). Strip special characters per Adobe's escaping rules before splitting on tabs.

## Coming change to DMA

From March 31, 2027, Nielsen DMA columns (`geo_dma`, `m_geo_dma`) are filled only for organizations with their own Nielsen license.
