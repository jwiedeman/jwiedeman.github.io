---
title: Data Warehouse
summary: Data Warehouse runs large report requests with unlimited rows and a few dimensions Workspace lacks, such as ECID and Purchase ID, and delivers files by email or cloud storage within 72 hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse-bp.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/component-support.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/t-dw-group.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/t-dw-create-request.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
order: 5
---

Data Warehouse is a request queue for big flat reports: choose a report suite, date range, dimensions, metrics and optionally a segment, and Adobe builds a file. Unlike Workspace, it has no row limit, and unlike [data feeds](doc:adobe-analytics/use/data-feeds), the result is already aggregated.

## When to use it

- You need every value of a high-cardinality dimension, such as all order IDs with revenue, or all ECIDs in a segment.
- You need a dimension only Data Warehouse has: **Experience Cloud Visitor ID**, **IP Address**, **Page URL**, **Purchase ID** or **Visitor ID**.
- You want a scheduled extract to another system without building a feed pipeline.

Use Workspace for anything interactive, and data feeds for hit-level detail.

## Make a request

1. Open **Tools → Data Warehouse → Add** (product admins, or users in a profile with the Data Warehouse permission).
2. Name the request, pick the report suite and date range, and choose granularity (None, Hour, Day, Week, Month, Quarter or Year).
3. Add an optional segment, then breakdowns (dimensions) and metrics.
4. Choose the delivery: email, or a cloud account and location. Schedule it if it repeats.

Requests take up to [[fact:adobe-analytics#dw_delivery]], longer for multi-year pulls on large suites. Files over 1 MB are zipped; email attachments are capped at 10 MB, so use cloud delivery for anything big.

## How it differs from Workspace

- **First value wins.** Data Warehouse reports the first value seen in the reporting period, which can differ from Workspace's allocation.
- **Complete periods only.** A request for the current week is not built until the week has ended.
- **Missing components.** No pathing metrics (entries, exits, bounces), and no AM/PM, hit depth, return frequency, time-spent buckets, single-page visits, US states and some others. Some dimensions can be reported but not used in a segment.
- **"Unspecified" for classifications** means values you classified as "Unspecified", not unclassified values as in Workspace.
- **Not on rollups.** Data Warehouse works on global and child report suites, not rollups.

Adobe changed two behaviors in 2026: spaces in segment values are now kept, as in Workspace, and deleted classification values now show as blank. Old and new extracts of the same request can therefore differ.

Splitting a long date range into one request per month is usually faster than one request with monthly granularity.
