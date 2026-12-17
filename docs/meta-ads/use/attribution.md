---
title: Attribution settings
summary: Meta credits a conversion to an ad if it falls within the ad set's click and view windows, 7-day click and 1-day view by default; since January 2026 the 7-day and 28-day view windows are gone from reporting.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/
  - https://developers.facebook.com/docs/marketing-api/reference/ad-campaign/
  - https://www.jonloomer.com/meta-ads-attribution-setting-a-complete-guide/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
order: 1
---

Meta counts a conversion for an ad when the person who converted had clicked or viewed that ad within a set time before. The **attribution setting** on each ad set fixes those windows. It decides which conversions Meta optimizes toward, and it is the default for that ad set's reports.

## The windows

| Type | Options | Counts |
|---|---|---|
| Click-through | 1 day, 7 days | Conversions after a click on the ad |
| Engaged-view | 1 day | Conversions after watching a video ad for a while without clicking |
| View-through | None, 1 day | Conversions after seeing the ad without clicking |

The default is [[fact:meta-ads#default_attribution]], according to a widely used third-party guide; we could not read Meta's help page on it. In the API the setting is the ad set's `attribution_spec`, with event types `CLICK_THROUGH`, `VIEW_THROUGH` and `ENGAGED_VIDEO_VIEW`. Which windows are allowed depends on the campaign objective and optimization goal.

## What changed

- **2021:** with Apple's App Tracking Transparency, the default moved from 28-day click and 1-day view to the shorter windows above, according to third-party guides.
- **January 12, 2026:** the Ads Insights API stopped returning 7-day view (`7d_view`) and 28-day view (`28d_view`) results. 1-day click, 7-day click, 28-day click, 1-day engaged view and 1-day view remain, matching Ads Manager.

Comparisons with older reports that used longer view windows will show a drop that is a reporting change, not lost sales.

## Reading the numbers

- **View-through credit is generous.** Anyone who scrolled past the ad and bought within a day counts. Turn the view window off in reports when you want click-driven results only.
- **Meta and your analytics tool use different rules.** Analytics tools usually credit the last click from any source; Meta credits its own ads within its windows, whatever else the buyer clicked. Both can claim the same order.
- **Only matched events can be attributed.** Unmatched events appear in Events Manager but not against ads. Better [match quality](doc:meta-ads/setup/match-quality) raises attributed conversions without any change in sales.

For a test of what ads truly cause, Meta offers conversion lift studies, which compare people who could and could not see the ads.
