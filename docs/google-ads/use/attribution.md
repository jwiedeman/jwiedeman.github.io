---
title: Attribution and conversion windows
summary: Google Ads offers only data-driven and last-click attribution, reports conversions on the day of the click, and counts them inside windows you set per conversion action.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/6259715
    quotes:
      - "Last click: Gives all credit for the conversion to the last-clicked ad and corresponding keyword."
      - "it uses your account's data to calculate the actual contribution of each interaction across the conversion path"
      - "The Data-driven model is the default attribution model for most conversion actions."
      - "The first click, linear, time decay, and position-based attribution models are no longer supported by Google."
      - "You can use this setting for website and Google Analytics conversion actions."
      - "The setting also affects any bid strategies that use the data in the Conversions column."
      - "Google paid channels: Google Ads channels can receive credit for a conversion."
      - "Paid and organic channels: Both paid and organic channels can receive credit for a conversion."
      - "Go to Attribution within the Goals menu"
      - "The Model comparison report lets you compare 2 different attribution models side-by-side."
      - "it only changes the way your conversions are counted in your Conversions and All conversions columns going forward"
      - "you can add the current model columns"
      - "you must select your attribution model in the manager account"
  - url: https://support.google.com/google-ads/answer/13427716
    quotes:
      - "Starting in June 2023, we'll remove the ability to select first click, linear, time decay, and position-based attribution models"
      - "starting in September 2023, we'll switch any conversion actions still using these models to data-driven attribution"
  - url: https://support.google.com/google-ads/answer/3123169
    quotes:
      - "When you select Paid and organic channels, conversion window changes must be done in Google Analytics."
      - "A conversion window is the period of time after an ad interaction (such as an ad click or video view) during which a conversion, such as a purchase, is recorded in Google Ads."
      - "You can set it anywhere from 1 to 30, 60, or 90 days for Search and Display campaigns depending on the conversion source."
      - "windows of at least 7 days are recommended"
      - "If you don't customize the click-through conversion window when you create a new conversion, the default window is 30 days."
      - "Select how long to track conversions after a video engagement. You can add a custom number of days or set it anywhere from 1 to 30 days."
      - "when you create a new conversion, the default window is 3 days"
      - "If you don't customize the view-through conversion window when you create a new conversion, the default window is 1 day."
      - "You can add a custom number of days or set it anywhere from 1 to 30 days or 1 to 4 weeks."
      - "any changes apply to all conversions going forward"
      - "Check out the time lag report in your attribution reports."
      - "The time lag report in attribution reports will also be capped at 7 days"
      - "the Attribution time lag report reflects the time lag only for ad interactions on google.com that lead to conversions"
  - url: https://support.google.com/google-ads/answer/3438531
    quotes:
      - "When attribution is set to Paid and organic channels, count setting must be managed in Google Analytics."
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "if your ad was clicked on last week and that traffic converted this week, both the click and the conversion are reported back to last week"
      - "The primary conversion columns mentioned above are calculated based on the time of the click, not the time of the conversion."
      - "Conversions (by conv. time)"
      - "Data for these columns is available from March 2019. Store visit conversions and store sales conversions aren't included"
      - "Note that reporting lags can take up to 24-48 hours."
      - "may include modeled conversions in cases where you aren't able to observe all conversions"
      - "These models predict cross-device conversions that can't be directly observed."
      - "View-through conversions aren't included in the Conversions column, only in the View-through conversions and All conversions columns."
      - "attribute fractional credit for each conversion across multiple clicks"
  - url: https://support.google.com/google-ads/answer/10548233
    quotes:
      - "Modeled conversions will appear in the Conversions column"
order: 1
---

Attribution decides which ad interactions get credit for a conversion. In Google Ads you set it on each website or Google Analytics conversion action, and it changes what automated bidding learns from.[^1] If a manager account shares its conversion actions, the model is set there.[^1]

## Two models

| Model | Credit goes to | Note |
|---|---|---|
| **Data-driven** | The ad interactions on the path, in shares Google calculates from your account's data[^1] | The default for most conversion actions.[^1] Produces fractions of a conversion, such as 0.33[^5] |
| **Last click** | The last ad clicked, and its keyword[^1] | Simple to explain. Ignores earlier ads that started the journey |

First click, linear, time decay and position-based are gone.[^1] Google announced that they could not be chosen for new use from June 2023, and that it would move remaining actions to data-driven from September 2023.[^2] Old guides that recommend them are out of date.

The other setting is which channels can earn credit. With **Google paid channels**, only Google ads can. With **Paid and organic channels**, unpaid visits can take a share too.[^1] The second option moves two other settings out of Google Ads: you then change the conversion window[^3] and the counting method[^4] in Google Analytics.

## Conversion windows

A window is how long after an ad interaction a conversion can still be credited to it.[^3]

| Window | Range | Default |
|---|---|---|
| Click-through | 1 day to 30, 60 or [[fact:google-ads#click_window_max]], depending on the source | [[fact:google-ads#click_window_default]] |
| Engaged-view (video) | 1 to 30 days | [[fact:google-ads#engaged_view_window_default]] |
| View-through | 1 to 30 days | [[fact:google-ads#view_window_default]] |

Shortening a window can reduce reported conversions even if buyers behave exactly as before. Choose it from how long your customers take to decide, which the time lag report shows, within the limits below. Google recommends at least 7 days for clicks. Changes apply only to future conversions.[^3]

### Why the time lag report can be misleading

The report stops at your current window,[^3] so a window that is too short hides its own problem. Suppose three customers buy 2, 6 and 12 days after their ad clicks:

| Click window in effect | Purchases inside it | Longest observed delay |
|---|---:|---:|
| 7 days | 2 | 6 days |
| 30 days | 3 | 12 days |

With the 7-day window, seeing nothing after day six is no evidence that buyers decide that fast. Check against the time from inquiry to sale in your own records. The report also covers only ad interactions on google.com, not the Display Network or search partners.[^3]

View-through conversions never enter the **Conversions** column. They appear in their own column and in **All conversions**.[^5]

## Reported on the day of the click

The main conversion columns put each conversion at the time of the ad click, not the time it happened.[^5] A sale on March 20 from a March 1 click is added to March 1. So:

- Recent days look worse than they will later. Do not judge last week's campaigns on Monday.
- Totals for a past period can keep rising for as long as the window.
- Comparisons with your shop's orders, which carry the date of the sale, will not match day by day.

To see conversions by the time they happened, add the **(by conv. time)** columns, such as **Conversions (by conv. time)**. They have data from March 2019, and leave out store visits and store sales.[^5]

Reports can lag by [[fact:google-ads#reporting_delay]]. The **Conversions** column may also include modeled conversions,[^5] for example where [consent](doc:google-ads/setup/consent) is missing[^6] or where someone switched devices.[^5]

## Compare models before switching

1. Open **Goals → Attribution → Model comparison**.
2. Pick the two models. The report shows them side by side.[^1]

Look there before switching, because a new model changes what automated bidding aims for. It applies only from then on. To see past conversions under the new model, add the **(current model)** columns.[^1]
