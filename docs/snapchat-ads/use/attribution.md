---
title: Attribution windows
summary: Snap reports conversions within 28 days of a swipe and 1 day of a view by default; you can shorten the windows and choose whether to report by conversion time or ad time.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/measurement
order: 1
---

Snap credits a conversion to an ad when the person swiped up on (clicked) or viewed it within a set window before converting. The default in Snap's reporting API is [[fact:snapchat-ads#default_windows]].

| Window | Options |
|---|---|
| Swipe-up | 1 day, 7 days, 28 days (default) |
| View | none, 1 hour, 3 hours, 6 hours, 1 day (default), 7 days |

A 28-day view window existed until 2021; Snap returns only legacy data for it now.

## Conversion time or ad time

Reports can place a conversion on the day it happened (`conversion`, the default) or on the day of the ad interaction (`impression`). The second shows which days' spend produced results; the first matches your own sales calendar better.

## Pixel and server events are partly tracked

Snap splits conversions into two groups. Android in-app and opted-in iOS users are fully tracked. Pixel events, Conversions API events and opted-out iOS users are partly tracked: totals and the main breakdowns work, but region, DMA, device make, lifestyle category, product and hourly breakdowns are not available for them.

## Recent numbers change

Conversion metrics after the API's `conversion_data_processed_end_time` are still being processed. Do not judge yesterday's results as final.

## iOS app campaigns

For campaigns measured through Apple's SKAdNetwork, ad-level conversions may be modeled, hourly data is not available, and Snap advises waiting at least 48 hours before changing bids or budgets.

## Why Snap and your analytics disagree

Snap credits its own ads within its windows, including views. Your analytics tool usually credits the last click from any source. Both can claim the same order, so compare trends, not totals.
