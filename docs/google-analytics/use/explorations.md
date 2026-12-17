---
title: Explorations
summary: Build custom tables, funnels and paths in Explore. Extend data retention first, or you can only look back two months.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/7579450
  - https://support.google.com/analytics/answer/13331292
  - https://support.google.com/analytics/answer/7667196
  - https://support.google.com/analytics/answer/9305587
  - https://support.google.com/analytics/answer/12229528
order: 2
---

Explore answers questions that standard reports cannot: funnels, sequences, overlaps, and tables of any two dimensions. The price is a shorter memory. It can only see data inside the [retention period](doc:google-analytics/admin/data-retention), which is [[fact:google-analytics#retention_default]] unless someone changed it.

## Pick a technique

| You want to | Use |
|---|---|
| Cross two or more dimensions | Free form |
| See where people drop out | Funnel exploration |
| See what people do before or after something | Path exploration |
| Compare groups and who is in both | Segment overlap |
| See if people come back | Cohort exploration |
| Follow one visitor | User exploration |
| Find which channels bring valuable customers | User lifetime |

## Build a table

1. Click **Explore**, then **Blank**.
2. In **Variables**, set the dates. Then click **+** beside Dimensions and Metrics and import what you need.
3. Drag them into **Tab settings**: dimensions to Rows, metrics to Values.
4. Add a filter or segment to narrow it.

## Build a funnel

1. Choose **Funnel exploration** and click the pencil beside **Steps**.
2. Add each step as an event, such as `view_item`, `add_to_cart`, `begin_checkout`, `purchase`.
3. Decide if it is **open**. A closed funnel counts only people who began at step 1. An open one lets them join later.
4. Choose "directly followed by" only if nothing may happen in between. "Indirectly" is usually right.

## Segments

A segment picks users, sessions or events. The choice changes the answer. A user segment of "bought" includes everything those people did, even visits without an order. A session segment includes only the visits with one.

## Share

Only you can see a new exploration. To share it you need the Analyst role or higher. Others can then view it but not edit it; they make a copy instead. Only its creator can delete it, so copy important ones before someone leaves.

Export to Sheets, CSV or PDF from the top right. Exports stop at 100,000 rows.

## Limits

- 200 explorations per person and 500 shared per property
- 20 dimensions and 20 metrics
- 10 tabs, 10 segments, and 10 filters per tab
- Above [[fact:google-analytics#sampling_limit]] in one query, results are [sampled](doc:google-analytics/troubleshoot/why-numbers-differ). Shorten the dates or use BigQuery

Explorations and standard reports can disagree, because they are calculated from different stores. Use the standard report as the official number and the exploration for the pattern.
