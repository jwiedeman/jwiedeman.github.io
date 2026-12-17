---
title: Attribution windows and models
summary: By default AdRoll credits a conversion to the last AdRoll click within 30 days, or failing that the last view within 7 days (30 for awareness campaigns); change both under Analytics → AdRoll Attribution → Settings.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/360049275352-What-is-AdRoll-s-attribution-model
  - https://help.adroll.com/hc/en-us/articles/213555607-Attributing-Conversions-to-Your-Campaign
  - https://help.adroll.com/hc/en-us/articles/226109848-View-Through-Conversion-Window
  - https://help.adroll.com/hc/en-us/articles/360016661011-Discrepancies-in-Traffic-and-Conversion-Tracking
  - https://help.adroll.com/hc/en-us/articles/39889372379661-Cross-Channel-Attribution-Add-On
---

AdRoll's default model is "blended last touch": 100% of the credit goes to the last AdRoll ad the person interacted with before converting, and a click beats a view. A conversion after a click is a **click-through conversion** (CTC); one after only an impression is a **view-through conversion** (VTC).

## Default windows

[[fact:adroll#default_windows]].

AdRoll set the view window to 7 days after its own testing found most incremental conversions happen within a week. One of its help pages describes the conversion window as adjustable from 1 to 30 days; another describes the defaults above. Check the settings screen for the limits in your account.

## Change them

1. Open [[fact:adroll#attribution_settings_path]].
2. Choose a model, or adjust the lookback under **View-Through Credit** and click **Apply**.

AdRoll advises changing settings no more than once a month, so that campaigns have time to adjust.

## Models

The settings offer rule-based models (AdRoll's blended default, last click, last touch, first touch, linear, positional) and two custom ones, position-based and time-based, where you set the share of credit. You can also give only part of the credit, for example 50% of view-through conversions, if other channels are running too. Linear and positional make no difference when you run only one AdRoll channel.

## Why AdRoll reports more than your analytics

- **View-throughs.** GA4 and most shop reports credit only clicks or the last visit's source. AdRoll counts people who saw an ad and later bought, however they arrived.
- **Every platform claims the same sale.** AdRoll, Google Ads and Meta each credit an order to themselves. Add them up and you get more orders than you had.
- **What AdRoll cannot see.** It counts only conversions on your own site that the pixel recorded. Marketplace sales, phone orders, third-party checkouts and visitors whose browser blocks its tracking (AdRoll names Safari) are missing.

AdRoll sells a Cross-Channel Attribution add-on that deduplicates conversions across channels using UTM tags. To compare fairly in your own tools, look at click-through conversions only.
