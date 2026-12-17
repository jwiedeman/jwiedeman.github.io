---
title: Conversions and merit pixels
summary: A MediaMath campaign counts conversions from up to ten merit pixels, within post-click and post-view windows of up to 30 days, with optional deduplication per user over a set number of minutes.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/apis/campaigns-api/openapi
  - https://apidocs.mediamath.com/guides/mobile-pixel-sdk
order: 2
---

A conversion in MediaMath is a fire of a **merit pixel**: an event pixel that a campaign has been told to count. The settings live on the campaign. The names below are the API's; the interface uses similar labels.

## Campaign attribution settings

| Setting | What it does | Range |
|---|---|---|
| `merit_pixels` | The pixels that count as conversions | 1 to 10 per campaign. Each must be an event pixel of the same advertiser |
| `weight` | Relative value of each merit pixel | 0 to 10, at least one above 0 |
| `funnel_position` | Order of pixels in a funnel | 1 to 10, no gaps |
| `pc_window_minutes` | Post-click window | Up to [[fact:mediamath#window_max]] |
| `pv_window_minutes` | Post-view window | Up to [[fact:mediamath#window_max]] |
| `pv_pct` | Share of post-view conversions to credit | 0 to 100%, default 100 |
| `conversion_type` | `every` counts every fire; `variable` counts one per user per window | Default `variable` |
| `conversion_variable_minutes` | Deduplication window for `variable` | 1 minute or more, default 1 |
| `has_custom_attribution`, `custom_attribution_source` | Use outside attribution instead, "3rd Party Attribution" or "T1 MTA via Neustar" | |

With a merit pixel set, at least one window must be above zero. Older campaigns used a single `merit_pixel_id`, which the API still accepts and keeps in sync with `merit_pixels`.

## Stop duplicate orders

With `conversion_type: variable` and the default one minute, the same person reloading a thank-you page two minutes later counts twice. Raise `conversion_variable_minutes` to cover reloads, or fire the merit pixel only once per order on your side. MediaMath does not document deduplication by order ID.

## Send order value

Put the order value and currency in the pixel's variables, as set on the pixel (for example `v1` for value and `s1` for currency). See [install](doc:mediamath/setup/install#pass-values).

## Why MediaMath shows more than GA4

Post-view conversions within a window of up to 30 days are counted, every DSP and ad platform you use credits the same sale, and MediaMath dates conversions by its own rules. Compare post-click conversions only, over the same window.
