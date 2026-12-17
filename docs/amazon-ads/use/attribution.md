---
title: Attribution windows
summary: Sponsored Products credits sales within 7 days of a click for sellers and 14 days for vendors, other Amazon ad types use 14 days, and Amazon's numbers include view-through conversions that other tools do not see.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/metrics/amazon-retail-conversions/purchases
  - https://advertising.amazon.com/API/docs/en-us/release-notes/index
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/01-overview
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/how-to
order: 1
---

An attribution window is how long after an ad Amazon still credits a conversion to it. Amazon sets these per ad type; you do not choose them.

| Ads | Window | Notes |
|---|---|---|
| Sponsored Products | [[fact:amazon-ads#sp_window]] | Reports label these 7d and 14d |
| Sponsored Brands, Sponsored Display, DSP (now DVA) | 14 days | Amazon moved all three to 14 days in its version 3 reports in March 2024 |
| Off-Amazon conversions (Ad Tag, Events API) | Up to 28 days | Amazon's conversions guide counts a conversion as ad-attributed if the person was reached by the ad in the 28 days before |
| Amazon Attribution (outside ads to Amazon) | 14 days, last click | See [attribution tags](doc:amazon-ads/setup/attribution-tags) |

Older API reports and exports show the window in the metric name, such as `purchases7d` and `sales14d`. Amazon's version 3 reports dropped those suffixes and apply the windows above.

## Views count too

Display, video and audio campaigns credit conversions after an ad was seen as well as clicked. The **counting method** on each [conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions) decides whether every conversion counts or only the first per person in 24 hours. Your web analytics tool sees only visits that arrive with a click, so it will report fewer conversions for Amazon than Amazon does. Neither is wrong; they answer different questions.

## Last touch and multi-touch

Standard metrics give each conversion to one ad. The newer reporting API also offers multi-touch versions of purchases, sales and units, which share credit across the ads a person met. Compare like with like: do not set a multi-touch figure from one report beside a single-touch figure from another.

## Totals change after the fact

Conversions arrive after the ad that earned them, so recent days keep growing until the window closes. Read the last two weeks as provisional. Amazon Attribution also restates figures after 1, 7 and 28 days for returns; we did not find the same documented for other reports.
