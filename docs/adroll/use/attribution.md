---
title: Attribution windows and models
summary: AdRoll gives clicks priority over views. The default view window is seven days for retargeting and 30 days for brand awareness.
status: proven
checked: 2026-12-29
sources:
  - url: https://help.adroll.com/hc/en-us/articles/360049275352-What-is-AdRoll-s-attribution-model
    quotes:
      - "Our default attribution model is a Blended Last Touch Attribution with a priority on clicks."
      - "gives 100% of credit to the last touch with a priority on clicks over views"
      - "Retargeting: Click last 30 days, View last 7 days."
      - "Brand Awareness: Click last 30 days, View last 30 days."
      - "as a view-through-conversion (VTC) if the conversion happened following an impression"
      - "You can find the active model under Analytics > AdRoll Attribution tab of your dashboard."
  - url: https://help.adroll.com/hc/en-us/articles/226109848-View-Through-Conversion-Window
    quotes:
      - "97% of incremental conversions happen within 7 days of viewing an ad"
      - "We set a window of 30 days to accommodate all use cases"
      - "Scroll down to View-Through Credit."
      - "Adjust the window under Lookback."
      - "Click Apply."
  - url: https://help.adroll.com/hc/en-us/articles/360049767391-What-is-the-lookback-window-for-attributing-conversions
    quotes:
      - "you can adjust this from 1-30 days"
  - url: https://apidocs.nextroll.com/crud-api/reference.html
    quotes:
      - "Duration of this advertisable's click through conversion window in days"
      - "Duration of this advertisable's view through conversion window in days"
  - url: https://apidocs.nextroll.com/graphql-reporting-api/schema.html
    quotes:
      - "The type of credit assigned: \"attributed\" or \"influenced\"."
      - "If the impression or click influenced the conversion, the value will be 0."
      - "The attribution model applied at the time of conversion."
  - url: https://help.adroll.com/hc/en-us/articles/360016661011-Discrepancies-in-Traffic-and-Conversion-Tracking
    quotes:
      - "Safari has Intelligent Tracking Prevention technology, which restricts all third-party tracking."
      - "By default, AdRoll only reports on conversions we can track that happened on your own website."
      - "sells on marketplaces like Amazon, or uses a third-party checkout provider"
  - url: https://apidocs.nextroll.com/faq.html
    quotes:
      - "that data is not considered finalized until 48 hours after the start of the current UTC day"
      - "All of our dates and times are in UTC."
  - url: https://www.adroll.com/pricing
    quotes:
      - "A deduplicated view of traffic sources, revenue, conversions, average order value, and campaign performance."
      - "Combine UTM-tagged marketing activities with your AdRoll campaigns"
---

AdRoll's default model is "blended last touch". All the credit goes to the last AdRoll ad the person touched before converting, and a click beats a view.[^1] A conversion after a click is a **click-through conversion** (CTC). One that follows only an impression is a **view-through conversion** (VTC).

## Default windows

[[fact:adroll#default_windows]].[^1]

The 7-day view window comes from AdRoll's own testing, in which 97% of the extra conversions caused by ads came within a week of the view. It used to be 30 days.[^2]

For example, a view ten days before a purchase falls inside the default brand awareness window and outside the retargeting window. Compare like windows before judging which campaign did better.

## Change them

To change how far back AdRoll looks for a view, edit the view window.[^2]

1. Open [[fact:adroll#attribution_settings_path]].
2. Under **View-Through Credit**, change the window in **Lookback**.
3. Click **Apply**.[^2]

AdRoll gives the range as 1 to 30 days, depending on the model.[^3] The API holds one click window and one view window for each advertiser profile.[^4]

Note the date when you change anything. The conversion report records the model that applied when each conversion happened,[^5] so figures from before and after a change may not be comparable.

## Attributed and influenced

The granular conversion report also lists conversions that AdRoll ads "influenced". Those count as 0 in the attributed total.[^5] If you export the rows, add up the attributed conversions instead of counting lines.

## Why AdRoll and your analytics differ

- **Views count.** AdRoll credits people who saw an ad and later bought, when the view qualifies.[^1] Compare click-through conversions if you want something closer to a click-based report.
- **Check for overlap.** If two platforms each claim one purchase, adding the reports counts the order twice. Compare order IDs before adding totals.
- **Some sales are out of sight.** AdRoll reports conversions on your own website that it can track. Marketplace sales, offline sales and third-party checkouts are missing by default, and Safari's tracking prevention hides more.[^6]
- **The day is different.** AdRoll's API reports in UTC, and a day's figures are not final until 48 hours after that day began.[^7]

AdRoll sells a [cross-channel attribution add-on](doc:adroll/admin/plans#packages) that uses UTM tags to show one deduplicated count across channels.[^8] General causes are on the [attribution windows](doc:concepts/tracking/attribution-windows) page.
