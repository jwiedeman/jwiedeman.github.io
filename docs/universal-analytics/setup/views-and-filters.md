---
title: Views and filters
summary: A view was a separate set of reports from one property, shaped by filters that permanently changed its data. GA4 has no views.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/2649553
  - https://support.google.com/analytics/answer/1009618
  - https://support.google.com/analytics/answer/1033162
  - https://support.google.com/analytics/answer/1034823
  - https://support.google.com/analytics/answer/1034832
  - https://support.google.com/analytics/answer/1034836
  - https://support.google.com/analytics/answer/1009671
  - https://support.google.com/analytics/answer/3123666
  - https://support.google.com/analytics/answer/2853423
order: 6
---

Every hit sent to a property went to all its views. Each view then applied its own filters, goals, time zone, currency and permissions. Older pages call a view a **profile**.

A new property started with one unfiltered view. The usual advice was to keep three:

1. **Unfiltered**, never touched, as a backup.
2. **Test**, where new filters were tried.
3. **Main**, used for reporting.

## What a filter could do

| Type | Effect |
|---|---|
| Exclude | Dropped matching hits |
| Include | Dropped everything that did not match. With two include filters a hit had to match both |
| Lowercase, uppercase | Merged `/About` and `/about` |
| Search and replace | Rewrote a value |
| Advanced | Built one field from parts of others, such as hostname plus path |

Common uses were leaving out office traffic by IP address, keeping one subdomain or folder, and adding the hostname to page paths.

## What caught people out

- **Filters were destructive.** A wrong one lost data for good in that view.
- **Nothing was retroactive.** A new view showed data from the day it was created, and a filter could take 24 hours to start.
- **Order mattered.** Each filter worked on what the previous one left.
- **Filters were shared.** They belonged to the account, so editing one changed every view that used it.
- **A missing field skipped the filter.** A hit without a hostname passed straight through a hostname filter.
- **Deleting a view deleted its data.**

View settings also removed unwanted query parameters and defined [site search](doc:universal-analytics/use/reports). Session IDs left in addresses were a common reason for an [(other) row](doc:universal-analytics/reference/limits#other-rows). Up to five content groupings could be defined per view.

## User-ID views

Data for signed-in people could only be seen in a special User-ID view, which held just the sessions where an ID was sent. It could not be converted to or from a normal view. GA4 uses the ID in all reports.

## When you read old exports

Ask which view the file came from. Two exports for the same site and month can both be right and still disagree, because they came from views with different filters.

## In GA4

| View was used for | GA4 alternative |
|---|---|
| Removing office traffic | [Data filter](doc:google-analytics/setup/filter-traffic) |
| One subdomain or country | Comparison or report filter; subproperty in 360 |
| Lowercasing or rewriting values | Fix the value before sending it |
| Limiting who sees what | Separate property; subproperty in 360 |
| A backup | [BigQuery export](doc:google-analytics/setup/bigquery-export) |
