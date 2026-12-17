---
title: Attribution and conversion windows
summary: Google Ads offers only data-driven and last-click attribution, reports conversions on the day of the click, and counts them inside windows you set per conversion action.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/6259715
  - https://support.google.com/google-ads/answer/13427716
  - https://support.google.com/google-ads/answer/3123169
  - https://support.google.com/google-ads/answer/6270625
  - https://support.google.com/google-ads/answer/3438531
order: 1
---

Attribution decides which ad interactions get credit for a conversion. In Google Ads it is set on each conversion action, and it changes what Smart Bidding learns from.

## Two models

| Model | Credit goes to | Note |
|---|---|---|
| **Data-driven** | Shared across the Google ad interactions on the path, in proportions Google calculates from your account's data | The default for most conversion actions |
| **Last click** | The last Google ad clicked | Simple to explain. Ignores earlier ads that started the journey |

First click, linear, time decay and position-based were removed in 2023. Google stopped offering them for new actions in June 2023 and moved the remaining actions to data-driven in September 2023. Old guides that recommend them are out of date.

Both models only divide credit among Google ads unless the account uses **paid and organic channels** attribution, which lets organic visits take credit for web conversions. With that option, the conversion window and counting method are managed in Google Analytics, not in Ads. App conversions always use Google paid channels.

## Conversion windows

A window is how long after an ad interaction a conversion can still be credited to it.

| Window | Range | Default |
|---|---|---|
| Click-through | 1 day to 30, 60 or [[fact:google-ads#click_window_max]], depending on the source | [[fact:google-ads#click_window_default]] |
| Engaged-view (video) | 1 to 30 days | [[fact:google-ads#engaged_view_window_default]] |
| View-through | 1 to 30 days | [[fact:google-ads#view_window_default]] |

A shorter window counts fewer conversions; it does not make the ads work less well. Choose it from how long your customers take to decide. Changes apply only to future conversions.

## Reported on the day of the click

The main conversion columns put each conversion on the date of the ad interaction, not the date it happened. A sale on March 20 from a March 1 click is added to March 1. So:

- Recent days always look worse than they will. Do not judge last week's campaigns on Monday.
- Totals for a past period keep rising for as long as the window.
- Comparisons with your shop or GA4, which use the conversion date, will not match day by day.

To see conversions by the date they happened, add the **(by conv. time)** columns, such as **Conversions (by conv. time)**. They have data from March 2019, and leave out store visits and store sales.

Reports can lag by [[fact:google-ads#reporting_delay]]. The Conversions column may also include modeled conversions, from [consent](doc:google-ads/setup/consent) gaps and from cross-device journeys Google cannot observe directly.

## Compare models before switching

The **Model comparison** report, in the Attribution section of Google Ads, shows how the same conversions would be credited under the other model. Look there before switching: changing the model on a conversion action that Smart Bidding uses changes what it optimizes toward, and, like every conversion setting, applies only from the day you change it.
