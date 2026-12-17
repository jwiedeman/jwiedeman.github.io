---
title: Common problems
summary: DV360 measurement faults with their cause and fix. Covers line items with no conversions, too many conversions, missing remarketing lists, GA4 links that show nothing and line items that do not spend.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/2997485
  - https://support.google.com/displayvideo/answer/13681097
  - https://support.google.com/displayvideo/answer/2697097
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/displayvideo/answer/6002740
  - https://support.google.com/displayvideo/answer/7509551
  - https://support.google.com/analytics/answer/10439659
order: 1
---

## A line item shows no conversions

| Cause | Fix |
|---|---|
| No Floodlight activity attached to the line item | Add it under **Conversion tracking** on the line item |
| Windows set to 0 with a long sales cycle | 0 means 24 hours. Lengthen the post-click and post-view windows. The change is not applied backward |
| The activity is disabled or attribution is off | Check its status and the attribution setting |
| Activity edited in DV360 but the site still has the old tag | Editing an activity does not update the site. Export and reinstall the tag |
| Floodlight managed in Campaign Manager 360 | Check the activity there; its shorter window wins |
| `dclid` missing | Enhanced attribution off, a redirect dropping the parameter, or consent-limited ads. See [click IDs](doc:display-video-360/reference/click-ids) |
| `quantity` of 0 or missing on a sales tag | Must be a whole number above 0, or nothing is counted |

## Too many conversions

- **Post-view counted in full.** Switch the line item to post-click plus a percentage of post-view, or shorten the window. See [attribution](doc:display-video-360/use/attribution).
- **Several activities on one line item.** Their counts are added together. Attach only the ones that mean the same thing.
- **Same tag installed twice,** in code and Tag Manager. Tag Assistant shows both.
- **Standard counting on a lead form.** Use Unique or Per session.
- **No `transaction_id`** on sales tags, so a reloaded confirmation page counts again.

## Fewer conversions than expected after a Campaign Manager 360 setup

Google warns of up to about 30% fewer conversions when clicks and impressions are tracked in Campaign Manager 360 but creatives are served by another ad server. The advertiser's ad server setting cannot be changed; create a second advertiser with the right setting if needed.

## Remarketing list stays empty

- **Remarketing** is not ticked on the activity. Without Campaign Manager 360, it must be ticked in DV360.
- Visitors denied `ad_personalization`. See [consent](doc:display-video-360/setup/consent).
- `allow_ad_personalization_signals` is `false` on the base tag.

## GA4 link shows no DV360 data

- **Enhanced attribution** is off in DV360 or Campaign Manager 360. GA4 needs it.
- The link was just made. It does not backfill earlier data.
- The link request is waiting for a DV360 Admin to accept it.

## A line item does not spend

Measurement is often blamed, but the usual reasons are buying settings. One that surprises people: the [authorized sellers](doc:display-video-360/use/authorized-sellers) setting excludes inventory whose ads.txt does not list the seller. Check it before widening bids.
