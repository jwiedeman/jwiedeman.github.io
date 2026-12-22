---
title: Conversions and merit pixels
summary: A campaign counts fires of up to ten merit pixels as conversions, within click and view windows of up to 30 days. The default deduplication window is one minute, which is too short for most shops.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/_bundle/apis/campaigns-api/openapi.yaml
    quotes:
      - 'Merit pixels for multi-merit attribution (up to 10 per campaign).'
      - 'Each `pixel_id` must reference an event pixel that belongs to the campaign''s advertiser.'
      - '`weight` accepts values from 0.00 to 10.00 with at most 2 decimal places; at least one pixel must have a weight greater than 0.'
      - 'if any pixel has a funnel position then all pixels must have one, with no gaps (1 to N).'
      - 'pc_window_minutes: type: integer nullable: true format: int32 minimum: 0 maximum: 43200'
      - 'pv_window_minutes: type: integer nullable: true format: int32 minimum: 0 maximum: 43200'
      - 'at least one of pc_window_minutes or pv_window_minutes must be greater than 0.'
      - 'pv_pct: type: number format: float default: 100 minimum: 0 maximum: 100'
      - 'conversion_type: type: string enum: - every - variable default: variable'
      - 'conversion_variable_minutes: type: integer default: 1'
      - 'Deduplication window in minutes. Must be 1 or greater when conversion_type is variable.'
      - 'To attribute all merit events without a deduplication window, use conversion_type: every'
      - 'Deprecated. Use `merit_pixels` instead.'
      - 'Set up (update) both fields at the same time is not supported.'
      - 'custom_attribution_source: type: string enum: - 3rd Party Attribution - T1 MTA via Neustar'
  - url: https://apidocs.mediamath.com/guides/mcp/tool-reference
    quotes:
      - "replaces the campaign's whole merit configuration"
      - 'goal_type cannot be roi or cpa unless use_optimization is true and a merit pixel is set on the parent campaign.'
      - 'max 2 decimal places, default 1.00'
  - url: https://apidocs.mediamath.com/apis/log-level-data-service/overview
    quotes:
      - 'the changes to the window will only be reflected moving forward. MediaMath systems and services will not recalculate the past data with the new window.'
      - 'Attributed events - every day the past 30 days are being rewritten'
      - 'post-View or post-Click conversion Flag. Returns PV or PC'
  - url: https://apidocs.mediamath.com/guides/audience-onboarding
    quotes:
      - "Representing a consumer's order in your system, this value can be useful for log level data analytics"
      - 'revenue value is used to inform MediaMath Platform attribution (for ROAS / ROI goals)'
  - url: https://apidocs.mediamath.com/_bundle/apis/reporting-api/openapi.yaml
    quotes:
      - '`post_click_conversions`<br>Post-Click Conversions|'
      - 'Post-Click Conversions (Unweighted)'
      - 'Post-View Conversions (Unweighted)'
      - 'Total Conversions (Unweighted)'
  - url: https://apidocs.mediamath.com/apis/log-level-data-service/faq
    quotes:
      - 'a timestamp adjusted from GMT to the time zone of the campaign which served the impression is also provided, as this is the timestamp used for reporting purposes'
      - 'For event (pixel) logs, only the GMT timestamp of the pixel fire is provided.'
order: 2
---

A pixel fire is not a conversion until a campaign says so. You do that by adding the event pixel to the campaign as a **merit pixel**. Without one, the campaign's strategies cannot use a CPA or ROI goal.[^2]

## Settings

They belong to the campaign. These are the API's names and limits.[^1]

| Setting | What it does | Limits |
|---|---|---|
| `merit_pixels` | Pixels that count as conversions | Up to 10, all event pixels of the campaign's advertiser |
| `weight` | How much a conversion on that pixel counts in weighted totals | 0 to 10, default 1. At least one above 0 |
| `funnel_position` | Order in a funnel | If one pixel has it, all need it, with no gaps or repeats |
| `pc_window_minutes` | Time allowed after a click | Up to 43,200 minutes (30 days) |
| `pv_window_minutes` | Time allowed after a view | Up to 43,200 minutes (30 days) |
| `pv_pct` | A percentage for post-view conversions. The reference does not explain it | 0 to 100, default 100 |
| `conversion_type` | `variable` applies a deduplication window, `every` counts every fire | Default `variable` |
| `conversion_variable_minutes` | Length of that window | 1 or more, default 1 |
| `custom_attribution_source` | Marks attribution done elsewhere | "3rd Party Attribution" or "T1 MTA via Neustar" |

With a merit pixel set, at least one of the two windows has to be above zero.[^1]

An older field, `merit_pixel_id`, holds a single pixel and is deprecated. Do not send it together with `merit_pixels`.[^1] An update to `merit_pixels` replaces the whole list,[^2] so include the pixels you want to keep.

## Set the windows before launch

You can change the merit pixel or a window during a campaign, but only later data follows the new rule. MediaMath does not recalculate the past.[^3] A report across the change mixes two definitions, so write down the date.

## Raise the deduplication window

The default window is one minute.[^1] Someone who reloads the thank-you page two minutes later can count twice. For a shop, a day (1,440 minutes) is a safer start. A longer window can also hide a real second order.

MediaMath accepts an `order_id`, but describes it as useful for log analysis,[^4] not for removing repeats. The reliable fix is to [fire the pixel once per order](doc:concepts/tracking/duplicate-events#send-each-order-once).

## Send the order value

ROAS and ROI goals work from the revenue value.[^4] See [pass values](doc:mediamath/setup/install#pass-values) for the parameters, and check them on a test order before you optimize toward ROI.

## Read the reports

- **Weights change the counts.** Reports have both weighted and unweighted conversions.[^5] If you set any `weight` other than the default of 1,[^2] compare the unweighted number with your shop.
- **Recent days keep moving.** In the log files, attributed conversions are rewritten every day for the past 30 days.[^3] Do not close a month on its last day.
- **Reports use the campaign's time zone.** Raw pixel logs carry only GMT.[^6] Your analytics tool may use a third.
- **Clicks and views are separate.** Each conversion is marked post-click or post-view.[^3] Compare only post-click conversions with an analytics tool, which cannot see that somebody was shown an ad. [Attribution windows](doc:concepts/tracking/attribution-windows) explains why two ad platforms can both claim one sale.
