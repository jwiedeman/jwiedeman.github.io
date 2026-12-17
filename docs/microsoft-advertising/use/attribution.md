---
title: Attribution and windows
summary: Conversion goals use last-click attribution by default, with data-driven as the alternative. Click windows run up to 90 days and view-through windows up to 30.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/campaign-management-service/attributionmodeltype?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_convsvsallconvs
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
order: 1
---

Attribution is set on each conversion goal.

| Model | Credit | View-through conversions |
|---|---|---|
| **Last click** (default) | The last ad clicked | Reported separately, under View-through conversions and All conversions |
| **Data-driven** | Shared across the ad interactions on the path | Not stated |
| **Last touch** | The last ad clicked or seen | Included in Conversions. Only for Audience Workflow campaigns |

Offline, app install and in-store goals have no attribution setting.

## Windows

| Window | Range | Applies |
|---|---|---|
| Conversion (click) | 1 minute to [[fact:microsoft-advertising#click_window_max]] | Time after a click in which a conversion counts |
| View-through | 1 minute to [[fact:microsoft-advertising#view_window_max]] | Time after an ad is seen without a click. View-through must also be on for the account |

Window changes do not affect conversions already counted. Imported and API conversions must also fall inside the goal's window; the Conversions API's own 90-day limit on event age is separate.

## Conversions and All conversions

A goal with **Include in "Conversions"** switched off appears only in the All conversions columns and is ignored by automated bidding. Use that for steps you want to watch, such as add to cart, and keep the Conversions column for what you pay to get.

## Why Microsoft and other tools disagree

Microsoft credits only its own ads, applies its own windows, and with view-through on can count visits that never clicked. GA4 and your shop count each order once across all channels. Microsoft does not document whether its reports place conversions on the click date or the conversion date, so check before comparing day by day.
