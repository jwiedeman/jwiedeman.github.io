---
title: Attribution
summary: Amplify credits conversions after a click within each rule's window, and after a viewable impression within 24 hours, reported by click or view date unless you switch to conversion date.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/track-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/dynamic-values/
  - https://www.outbrain.com/help/advertisers/how-does-outbrains-pixel-track-conversions/
---

## Windows

| Type | Window |
|---|---|
| Click-through | Set per conversion rule in **Window**. Outbrain's help does not state the range or the default |
| View-through | [[fact:outbrain#view_window]] after a viewable impression: at least half the ad on screen for at least one second (the MRC standard) |

View-through conversions are not counted for impressions on MSN, in apps using Outbrain's SDK, or on programmatic inventory. Reports show click and view conversions separately and as a total.

## Reporting date

By default a conversion is reported on the date of the click or view. You can switch the report to the date of the conversion. Recent days keep growing until the window closes, so a day-by-day comparison with GA4 needs the conversion-date view.

## Duplicates

Outbrain removes repeat conversions from the same user that arrive close together. It does not publish the time window. If one person really does buy twice in quick succession, send a different `orderId` with each so both count. If you track one advertiser's sale for several advertisers through a shared pixel, set a one-day window to avoid crediting both.

## Why Amplify shows more than GA4

- View-through conversions, which GA4 never credits to Outbrain.
- Outbrain credits every conversion in the window to itself; other platforms do the same.
- In the EU and UK, no conversion is recorded without consent, which can also make Amplify show fewer.

Tag your campaigns with UTM parameters so GA4 sees the same clicks, and compare click-through conversions only.
