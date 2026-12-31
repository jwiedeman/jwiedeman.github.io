---
title: Data feeds
summary: An Adobe Analytics data feed is the raw clickstream export, one row per hit, sent hourly or daily to Amazon S3, Google Cloud or Azure. How to set one up, load it and match Workspace totals.
status: proven
checked: 2026-12-30
recheck: 2027-03-31
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/data-feed-overview.md
    quotes:
      - "Data is delivered in hourly batches at the conclusion of each hour, or in daily batches at the conclusion of each day."
      - "A bucket configured on Amazon S3, Google Cloud Platform, Azure RBAC, or Azure SAS."
      - "Your account is an Analytics product admin, or your account belongs to a product profile with access to data feeds."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/create-feed.md
    quotes:
      - "Select [!UICONTROL **Create data feed**]."
      - "are available, but are not recommended."
      - "Choose whether to include a manifest file with each data feed delivery."
      - "This option paginates your data into uncompressed 2GB chunks."
      - "Only source report suites support data feeds; virtual report suites are not supported."
      - "To immediately begin processing data feeds for historical data, set this date to any date in the past when data is being collected."
      - "When selected, this option removes the end date, allowing a feed to run indefinitely."
      - "A 15-minute export frequency is possible, but is not available by default."
      - "Select this option to include data that arrived after the data feed job finished processing data within the set reporting frequency"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-contents.md
    quotes:
      - "Each row in this file contains a single server call."
      - "The column headers are delivered separately with the lookup files."
      - "The manifest file is always delivered last as a separate `.txt` file"
      - "All files are encoded using ISO-8859-1."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/data-feeds-best-practices.md
    quotes:
      - "Data feeds do not contain a service-level agreement unless explicitly stated in your contract with Adobe."
      - "can occasionally take up to 12 hours or more"
      - "consider the possibility that hits and files can be transferred more than once"
      - "consider adding `visit_num` and `visit_page_num` to help determine uniqueness"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/df-faq.md
    quotes:
      - "Columns without the `post_` prefix contain data exactly as it was sent to data collection."
      - "Adobe recommends using the `post_` version of a column where possible."
      - "Data feeds do not include bots filtered by"
      - "Any two feeds that are configured for the same RSID and dates have the same file name."
      - "For backfills older than 10 days, Adobe strongly recommends using daily granularity"
      - "most variables are considered as case-insensitive for reporting purposes"
      - "Case sensitivity is preserved in data feeds."
      - "Analytics automatically adds the bucket owner to the `BucketOwnerFullControl` ACL with each feed upload"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "Hits normally excluded from Analysis Workspace are included in data feeds."
      - "Analysis Workspace only includes data where `exclude_hit = 0`."
      - "Data from data sources might contain differences between raw data and Analysis Workspace."
      - "exclude all rows where `hit_source = 5,7,8,9`"
      - "Count the number of rows where a value is in `post_pagename` or `post_page_url`."
      - "Concatenate `post_visid_high`, `post_visid_low`, `visit_num`, and `visit_start_time_gmt`."
      - "`post_event_list = 1,200` indicates that the hit contained a purchase event and custom event 1"
      - "Exclude all rows where `duplicate_purchase = 1`."
      - "subtract the `post_cust_hit_time` value from the subsequent hit's `post_cust_hit_time` value"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-spec-chars.md
    quotes:
      - "When these reserved values are preceded by a backslash, they were sent as part of data collection."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/dma-data.md
    quotes:
      - "Beginning March 31, 2027, the following data feed columns are populated only for organizations that have a direct licensing agreement with Nielsen"
      - "DMA data in these tools isn't affected."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/dw-request-report-destinations.md
    quotes:
      - 'When using Amazon S3 with Data Feeds, Data Warehouse, and Classifications, only SSE-S3 encryption is supported'
      - 'You must provide a Role ARN (Amazon Resource Name) that Adobe can use'
order: 4
---

A data feed is the raw clickstream export of Adobe Analytics: one row per server call,[^3] delivered every hour or day to an Amazon S3, Google Cloud or Azure bucket you own.[^1] It is the way to put Analytics data in a warehouse, join it to other data, or keep it longer than your [retention period](doc:adobe-analytics/admin/data-retention). If you only need a large finished report, [Data Warehouse](doc:adobe-analytics/use/data-warehouse#data-warehouse-data-feeds-or-workspace) is less work.

## Set one up

1. Create a bucket in Amazon S3, Google Cloud or Azure (RBAC or SAS). You need to be a product admin, or have the data feeds permission.[^1]
2. In Analytics, open **Admin → Data feeds** and select **Create data feed**.[^2]
3. Choose the settings:[^2]
   - **Report suite**: a real one. Virtual report suites have no feeds.
   - **Columns**, one by one or from a template.
   - **Frequency**: **Daily** or **Hourly**. Customer Care can enable 15 minutes.
   - **Packaging type**: **Multiple files** splits the output into 2 GB pieces.
   - **Manifest**: choose **Manifest file**, which your loader will need. The other choices are a legacy finish file or none.
   - **Allow late-arriving hits**, if you use timestamped hits or data sources. Otherwise hits that arrive after the job ran are missing.
4. Set a start date. A past date backfills history; **Continuous feed** removes the end date.[^2]

FTP and SFTP still work but are not recommended.[^2] For backfills older than 10 days, choose daily: Adobe merges old hourly files, so hourly output is unpredictable.[^5]

### Amazon S3 settings

Adobe signs in to your bucket through an IAM role: you create the role and enter its **Role ARN** in the feed's destination. Only SSE-S3 encryption is supported,[^9] so a bucket that enforces KMS keys will not work. Adobe adds the `BucketOwnerFullControl` setting to each file, which gives the bucket's owner full rights to files that Adobe's account wrote.[^5]

## Load a delivery

- **Wait for the manifest.** If you asked for one, this `.txt` file is always delivered last. It lists the files, sizes and record counts. The column names come separately, with the lookup files.[^3]
- **Do not promise a delivery time.** There is no service level unless your contract has one. Feeds usually take a few hours, sometimes 12 or more.[^4]
- **Expect duplicates.** Hits and files can be sent twice. Identify a hit by `hitid_high` + `hitid_low`, adding `visit_num` and `visit_page_num` in the rare case that those repeat.[^4]
- **Read the files as ISO-8859-1**,[^3] and unescape tabs, newlines and backslashes that visitors sent, which are marked with a backslash.[^7]
- **Give each feed its own path.** Two feeds for the same suite and dates produce the same file names, and one overwrites the other.[^5]

## Read the columns

Many variables come twice. The plain column (`evar1`) is what was sent. The `post_` column (`post_evar1`) is the value after processing rules, VISTA rules and persistence. Adobe recommends the `post_` version; use the plain one to debug collection.[^5] [Data feed columns](doc:adobe-analytics/reference/data-feed-columns) lists them with their types and codes.

| To count | Use[^6] |
|---|---|
| Page views | Rows with a value in `post_pagename` or `post_page_url` |
| Visits | Distinct `post_visid_high` + `post_visid_low` + `visit_num` + `visit_start_time_gmt` |
| Visitors | Distinct `post_visid_high` + `post_visid_low` |
| Custom, download, exit links | `post_page_event` = 100, 101, 102 |
| Events | IDs in `post_event_list`, looked up in `event.tsv`: `1` is purchase, `200` is event1 |
| Orders and revenue | Rows with the purchase event, without `duplicate_purchase = 1`. Parse `post_product_list`, which is already in the report suite's currency |
| Time spent | Sort each visit by `visit_page_num`, then subtract each `post_cust_hit_time` from the next |

Text keeps its original case here, while reports treat most values as the same regardless of case.[^5] Lowercase before you group.

### An example query

Page views, visits and orders by day, in BigQuery-style SQL. It assumes you loaded the feed into a table called `hits` with the ID columns as text, and it was not run against a real feed.

```sql
SELECT
  DATE(date_time) AS day,
  COUNTIF(post_page_event = 0) AS page_views,
  COUNT(DISTINCT CONCAT(post_visid_high, '-', post_visid_low, '-', visit_num, '-', visit_start_time_gmt)) AS visits,
  COUNTIF(duplicate_purchase = 0
    AND CONCAT(',', post_event_list, ',') LIKE '%,1,%') AS orders
FROM hits
WHERE exclude_hit = 0
  AND customer_perspective = 0
  AND hit_source NOT IN (5, 7, 8, 9)
GROUP BY day
ORDER BY day;
```

The commas around `post_event_list` matter. Without them, a search for event `1` also finds 10, 201 and every other number with a 1 in it. The page view line counts [hits of type 0](doc:adobe-analytics/reference/data-feed-columns#page_event-codes), which should agree with Adobe's method in the table; compare the two on one day of your own data.

## Rows Workspace leaves out

Feeds contain hits that reports exclude. Filter them before you compare totals:[^6]

- `exclude_hit` other than 0
- `customer_perspective` other than 0 (mobile background hits), unless your virtual report suite includes them
- `hit_source` 5, 7, 8 or 9, if you want to leave out rows imported through data sources, which can differ from Workspace

Hits removed by bot rules are not in the feed at all.[^5]

## DMA columns change in March 2027

From March 31, 2027, `geo_dma` and `m_geo_dma` are empty unless your organization has its own Nielsen license. Workspace and Data Warehouse keep their DMA data.[^8]
