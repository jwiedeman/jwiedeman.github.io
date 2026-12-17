---
title: Attribution and windows
summary: DV360 credits Floodlight conversions to line items using post-click and post-view windows set per line item, capped by the Floodlight configuration's lookback, and counts a conversion as click-through when both apply.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/2997485
  - https://support.google.com/campaignmanager/answer/2823400
  - https://developers.google.com/doubleclick-advertisers/rest/v4/LookbackConfiguration
  - https://support.google.com/analytics/answer/10439659
  - https://support.google.com/displayvideo/answer/11969662
order: 1
---

Display ads are seen far more often than they are clicked, so DV360 counts two kinds of conversion:

- **Post-click**: the person clicked an ad and later converted.
- **Post-view**: the person saw an ad, did not click, and later converted.

If both apply, Floodlight counts the conversion as post-click only, so it is not counted twice.

## Two layers of windows

| Where | Setting | Range |
|---|---|---|
| Floodlight configuration (in Campaign Manager 360 or DV360) | Click and impression lookback | 0 to [[fact:display-video-360#lookback_max]] each; 0 turns that type off |
| Line item, per Floodlight activity | Post-click and post-view windows | From 0 days, which means within 24 hours |

With Campaign Manager 360, the shorter of the two applies. Window changes count only from then on.

## How much post-view to believe

Each line item chooses which conversions it reports:

1. All post-click and post-view conversions.
2. Post-click only.
3. Post-click plus a percentage of post-view.

Post-view counts include people who would have converted anyway, and an ad that was "viewed" may have been below the fold or on screen for a second. A short post-view window, or a fraction of post-view conversions, gives figures closer to the ads' real effect. Google does not suggest a percentage; the only reliable answer is a holdout or lift test.

## Bidding on GA4 conversions

Linking a GA4 property to a DV360 advertiser ([[fact:display-video-360#ga4_link_path]]) exports GA4 conversions to DV360 for custom bidding, attributed with GA4's paid and organic last-click model, and imports DV360 campaign data into GA4. It needs **Enhanced attribution** on in DV360 (or Campaign Manager 360). The link needs Editor on the property and Admin on the advertiser, covers up to 200 advertisers per property, and does not backfill.

## Why DV360 and other tools disagree

DV360 credits only its own line items, counts post-view conversions that click-based tools never see, and applies its own windows. GA4 and your shop see every channel and count each order once. Expect DV360's total to be higher than its share in GA4, and compare trends rather than totals.
