---
title: Attribution windows
summary: Pinterest shows conversions within 30 days of a click and 1 day of a view unless you choose other windows, and credits views as well as clicks.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.pinterest.com/en/business/article/conversion-insights
  - https://docs.supermetrics.com/docs/pinterest-ads-attribution-window-settings-change-april-1-2025
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
order: 1
---

Pinterest counts a conversion for an ad when the person clicked or viewed the Pin within a set number of days before converting. If you have not chosen windows, Pinterest shows [[fact:pinterest-ads#default_windows]].

You can change the conversion window in Ads Manager's conversion settings, and separately in Conversion insights, where you can save it as the default for the advertiser account. Pinterest gives a 30-day view and 30-day click setting as an example of a longer window for products people take time to decide on. A 60-day window exists in Ads Manager's reporting preference but not in Conversion insights.

## Engagement window

Older reports and tools also showed a 30-day engagement window. A reporting tool's changelog shows Pinterest's default label changing in April 2025 from 30-day click, 30-day engagement and 1-day view to 30-day click and 1-day view. We could not find Pinterest's own announcement.

## Reading the numbers

- Only `value` and `order_quantity` from your events reach conversion reports.
- Pinterest cannot split one event type by URL; all page visits roll into one count.
- Conversion insights take a few days to build, start only from the date your tag worked correctly, and fixed tag errors can take up to seven days to clear.
- Pinterest and your analytics tool use different rules. Pinterest credits its own Pins within its windows, including views; your analytics usually credits the last click. Both can claim the same order.
