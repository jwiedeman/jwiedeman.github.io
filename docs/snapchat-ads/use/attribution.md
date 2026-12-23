---
title: "Attribution windows"
summary: "By default Snap reports conversions within 28 days of a swipe, 2 days of an engaged view and 1 day of a shorter view; you can change the swipe and view windows and choose whether to report by conversion time or ad time."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Ads-API/measurement
    quotes:
      - "1_DAY, 7_DAY, 28_DAY (default)"
      - "28 days post-swipe, 2 day post-view for engaged views (5 seconds or longer) and 1 day post-view (views shorter than 5 seconds)"
      - "Engaged View Conversions are always available with a fixed attribution window of two days"
      - "7_DAY\nNot Allowed\nAllowed\nAllowed"
      - "this attribute only covers conversion by time of conversion"
      - "none, 1_HOUR, 3_HOUR, 6_HOUR, 1_DAY (default), 7_DAY"
      - "28_DAY view_attribution_window is deprecated, legacy data is available up until 1 March 2021"
      - "conversion (default), impression"
      - "return conversions based on the time the user triggered the conversion event, passing the value impression will return conversions based on the time the ad impression took place"
      - "Snap Pixel, iOS opted out users and users reported via Conversions API"
      - "Region (US Only)\nSupported\nNOT Supported"
      - "Hourly Conversions\nSupported\nNOT Supported"
      - "SLC (lifestyle category)\nSupported\nNOT Supported"
      - "for any time after the conversion_data_processed_end_time the conversion metrics are still undergoing processing and may change accordingly"
      - "Metrics are finalized 48 hours after the end of the day in the timezone set by the Ad Account"
      - "SKAdNetwork conversions reported at the Ad level or below may be modeled"
      - "waiting 48+ hours before adjusting Bids and Budgets"
      - "HOUR granularity is not available"
      - "The MMP conversion window is fixed and managed in the MMP settings"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/ad-squads
    quotes:
      - "SWIPE_28DAY_VIEW_1DAY (default), SWIPE_7DAY"
      - "The conversion_window attribute specifies the delivery optimisation window to be used for the Ad Squad"
      - "the frequency and quality of events and conversions determines whether a specific conversion window is available"
order: 1
---

Snap credits a conversion to an ad when the person swiped up on (clicked) or viewed it within a set window before converting. The defaults are [[fact:snapchat-ads#default_windows]].[^1]

| Window | Options |
|---|---|
| Swipe-up | 1 day, 7 days, 28 days (default) |
| Engaged view (5 seconds or longer) | Fixed at 2 days |
| View | none, 1 hour, 3 hours, 6 hours, 1 day (default), 7 days |

A 7-day view window cannot be combined with a 1-day swipe window. A 28-day view window is deprecated; Snap returns only data up to March 1, 2021 for it.[^1]

## Reporting window and delivery window

These are separate settings. The reporting window changes only what you see. The delivery window on each ad squad tells Snap which conversions to optimize for: 28-day swipe with 1-day view (the default), or 7-day swipe only.[^2] A shorter delivery window drops conversions credited to views alone, but a pixel with few or poor events may not be eligible for every window.[^2] If the two differ, the results you read are not the ones Snap is chasing.

## Conversion time or ad time

Reports can place a conversion on the day it happened (`conversion`, the default) or on the day of the ad impression (`impression`).[^1] The second shows which days' spend produced results; the first is easier to compare with your sales calendar.

## Pixel and server events are partly tracked

Snap splits conversions into two groups. Android in-app and opted-in iOS users are fully tracked. Pixel events, Conversions API events and opted-out iOS users are partly tracked. For them, totals, daily figures, age, gender, country and operating system work, but region, DMA, device make, lifestyle category, product and hourly breakdowns do not.[^1]

## Recent numbers change

Snap finalizes metrics 48 hours after the end of the day in the ad account's time zone. Conversions can still move after the time the API returns as `conversion_data_processed_end_time`, which covers only reports by conversion time.[^1] In reports by ad time, a day's total can keep growing until its windows close. Do not judge yesterday's results as final.

## App campaigns

For iPhone campaigns measured through Apple's SKAdNetwork, ad-level conversions may be modeled, hourly data is not available, and Snap advises waiting at least 48 hours before changing bids or budgets. In campaigns using unified attribution, the measurement partner's own window applies to its conversions, and changing Snap's windows does not affect them.[^1]

## Why Snap and your analytics disagree

Snap credits its own ads within its windows, including views. An analytics tool that credits the last click can claim the same order for another channel. To compare them more fairly, set Snap's view window to none and the swipe window to 1 or 7 days, and leave out engaged-view conversions, which the view window does not control. Then compare trends, not totals. More causes are under [rules that move the credit](doc:concepts/tracking/data-discrepancies#rules-that-move-the-credit).
