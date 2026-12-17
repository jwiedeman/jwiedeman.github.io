---
title: Why the numbers differ
summary: Two GA4 screens can show different totals because of processing delay, sampling, thresholds, the (other) row, estimated counts or scope. How to tell which one it is.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/13331292
  - https://support.google.com/analytics/answer/13331684
  - https://support.google.com/analytics/answer/9383630
  - https://support.google.com/analytics/answer/11198161
  - https://support.google.com/analytics/answer/9191807
  - https://support.google.com/analytics/answer/10597962
  - https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
order: 3
---

Look at the data quality icon at the top of the report first. It names sampling, thresholds and (other) when they apply.

| What you see | Cause | What to do |
|---|---|---|
| Recent days are low, or change later | Still processing | Wait 48 hours |
| Icon shows a percentage of data | Sampling | Shorter dates, standard report, or BigQuery |
| Rows missing; total larger than the rows | Threshold | Longer dates; remove demographics |
| A row called (other) | Too many distinct values | Fewer dimensions; BigQuery |
| Users differ by about 1 to 2% | Estimated counts | Accept it |
| Key events contain decimals | Data-driven attribution | [Expected](doc:google-analytics/use/attribution) |

## Processing delay

On a free property, part of the day's data arrives in 2 to 6 hours and the complete day about 12 hours after it ends. Google advises allowing [[fact:google-analytics#processing_time]]. Offline app events can arrive up to about three days late. Credit for key events can move for 12 days.

## Sampling

A query that touches more than [[fact:google-analytics#sampling_limit]] on a free property uses part of the data and scales up. In 360 the limit is 1 billion. It happens mostly in Explore. Small segments suffer most: a 10% sample of a group of 50 people means little.

## Thresholds

GA4 hides rows that might identify someone, mainly with age, gender, interests, search terms or audiences built on them, when few people are involved. You cannot switch it off. Widen the dates or remove the sensitive dimension.

Older advice says to turn off Google signals or switch to device-based identity. That applied when signals were part of user counts; they no longer are.

## The (other) row

Each report table has a maximum number of rows. Past it, the rarest values are merged into **(other)**. Page addresses with unique IDs are the usual cause, along with custom dimensions that hold user or session IDs. A dimension with more than 500 values puts you at risk.

Standard reports with one dimension suffer least. A second dimension, filter or comparison makes it more likely.

## Estimated counts

Users and sessions are estimated with a method called HyperLogLog++, because exact counts are slow. Google gives an error of about ±1.6% for sessions. You will never match BigQuery to the last digit.

## Sums that do not add up

Users cannot be added. Someone who visits on Monday and Tuesday is one user for the week but appears on both days. The same applies across channels and pages.

## GA4 against BigQuery

Besides the above, the export has no modeled visitors and no Google signals data. It contains people who refused consent, as separate anonymous visits. Reports show *active* users, so filter on `is_active_user`. Compare dates at least three days old, with the **Device-based** reporting identity.

## GA4 against Google Ads

By default, Ads counts a conversion on the day of the click, and GA4 on the day it happened. Their attribution, windows, time zones and counting differ too. Clicks are not sessions: one visitor can click twice in a session, or leave before the tag loads. Use the **Conversion performance** report in GA4's Advertising section when the two must agree.
