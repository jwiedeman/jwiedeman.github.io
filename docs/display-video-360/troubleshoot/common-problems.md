---
title: Common problems
summary: DV360 measurement faults with their cause and fix. Covers line items with no conversions, too many conversions, missing remarketing lists, GA4 links that show nothing and line items that do not spend.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/2997485
    quotes:
      - "This value starts at zero days"
      - "select one or more Floodlight activities to use to count conversions for the line item"
      - "A window of 0 counts events within 24 hours"
      - "Changing the conversion window doesn't change the number of conversions that were counted prior to the change"
      - "the effective window will be the shorter Campaign Manager 360 window"
      - "the number of conversions counted reflects the sum of all of the conversions counted by all of the Floodlight activities"
      - "All post-click conversions and a customizable percentage of post-view conversions"
  - url: https://support.google.com/displayvideo/answer/13681097
    quotes:
      - "status prevents Floodlight from counting conversions, including that conversion data in reports, and creating remarketing lists"
      - "Floodlight conversions must be enabled to measure conversions for YouTube & partners line items"
      - "If you don't use Campaign Manager 360 with Display & Video 360, Floodlight conversions must be enabled for remarketing to create first-party audience lists"
      - "make sure the Remarketing checkbox is selected"
  - url: https://support.google.com/displayvideo/answer/2697097
    quotes:
      - "All attribution will stop for the activity if you do not enable this"
      - "Creating or editing the Floodlight activity does not update the corresponding tags on your website"
      - "Standard: Counts every conversion"
      - "Transactions: Counts all conversions"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "If the value is zero, or the field contains a non-numeric value, no conversions will be counted"
      - "as this causes double-counting"
      - "data can take 24 - 48 hours to fully process"
      - "When you set the parameter's value to false, it will disable the usage of the data for personalized ads"
  - url: https://support.google.com/displayvideo/answer/6002740
    quotes:
      - "You may notice a conversion discrepancy of up to ~30% fewer conversions if you use this configuration in a setup where you use Campaign Manager 360 to track clicks or impressions but serve your creatives from a non-Google Marketing Platform ad server"
      - "Once an advertiser has been created, its ad server configuration can't be changed"
      - "you can always create multiple advertisers"
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "Remarketing in Google Ads, Display & Video 360, Search Ads 360"
  - url: https://support.google.com/analytics/answer/10439659
    quotes:
      - "The Enhanced Attribution option must be enabled for Display & Video 360 data to get reported in Google Analytics"
      - "Data backfill, or data generated before the linking process, will not be displayed in your reports"
      - "send a request to a user who has the Admin role for the Display & Video 360 advertiser so that user can complete the process"
      - "Enable Campaign Attribution: On by default. Turn this setting on to import Display & Video 360 campaign data"
  - url: https://support.google.com/displayvideo/answer/7509551
    quotes:
      - "Authorized Direct Sellers only: Only authorized sellers that directly own the inventory being monetized"
      - "Undeclared sellers are deemed unauthorized and are blocked to protect you"
      - "check the Targeting section of the deal troubleshooter to determine if a significant percentage of bid requests are filtered due to Authorized Seller state"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.lineItems
    quotes:
      - "If the line item's parent insertion order is not active, the line item can't spend its budget"
      - "This line item does not contain any valid creative. The line item will not run"
      - "No active inventory sources are being targeted. The line item will not run"
      - "The insertion order of this line item has its end date set in the past. The line item will not run"
  - url: https://support.google.com/campaignmanager/answer/2823400
    quotes:
      - "This is recommended for leads, sign-ups"
  - url: https://support.google.com/campaignmanager/answer/9182069
    quotes:
      - "Under Enhanced attribution check the Enable across Google Marketing Platform box"
      - "DCLID also isn't available on click trackers where the publisher has indicated a lack of consent (ltd=1)"
  - url: https://support.google.com/displayvideo/answer/12863891
    quotes:
      - "eliminates the need to enable conversion tracking at the Floodlight activity level"
order: 1
---

## A line item shows no conversions

| Cause | Fix |
|---|---|
| It is too soon | Data can take 24 to 48 hours to process[^4] |
| No Floodlight activity is selected on the line item | Select it under **Conversion tracking**[^1] |
| Windows are still at 0, where they start, and people take longer to buy | 0 means within 24 hours. Lengthen the windows. Past conversions are not recounted[^1] |
| The activity is **Disabled & archived**,[^2] or attribution is off[^3] | Check both settings on the activity |
| A YouTube line item, with Floodlight optimization off and the activity not enabled for YouTube | [Turn on one of the two](doc:display-video-360/setup/track-events#create-an-activity)[^2][^12] |
| The activity was edited but the site still has the old tag | Editing does not update the site. Export and reinstall the tag[^3] |
| Floodlight is managed in Campaign Manager 360 | Check the activity there. If its window is shorter, it wins[^1] |
| `dclid` is missing | Enhanced attribution is off, a redirect drops the parameter, or the ad was served without consent.[^11] See [click IDs](doc:display-video-360/reference/click-ids#when-there-is-no-dclid) |
| `quantity` is 0 or text on a sales tag | Send a whole number above 0, or nothing is counted[^4] |

## Too many conversions

- **Post-view counted in full.** Switch the line item to post-click plus a percentage of post-view,[^1] or shorten the window. See [attribution](doc:display-video-360/use/attribution).
- **Several activities on one line item.** Their counts are added together.[^1] Keep only the ones that mean the same thing.
- **The same tag installed twice,** for example in code and through an app integration.[^4] Look for both in Tag Assistant.
- **Standard counting on a lead form.** It counts every submission.[^3] Google recommends one per user or per session for leads.[^10]
- **Reloaded confirmation pages.** Transactions counting also counts every conversion.[^3] Stop the tag from firing again for the same order.

## Up to 30% fewer conversions with Campaign Manager 360

Google warns of this when Campaign Manager 360 tracks the clicks and impressions but another ad server delivers the creatives, and the advertiser is set to **Campaign Manager 360 and third-party ad servers**. That setting cannot be changed afterward. Create a second advertiser set to **Third-party ad servers only**.[^5] See [account structure](doc:display-video-360/admin/account-structure#choose-the-ad-server-when-you-create-an-advertiser).

## Remarketing list stays empty

- **Remarketing** is not selected on the activity. Without Campaign Manager 360, it has to be selected in DV360.[^2]
- The activity is disabled, which also stops its lists.[^2]
- Visitors deny `ad_personalization`.[^6] See [consent](doc:display-video-360/setup/consent).
- `allow_ad_personalization_signals` is `false` on the base tag.[^4]

## GA4 link shows no DV360 data

- **Enhanced attribution** is off in DV360 or Campaign Manager 360. GA4 needs it.[^7]
- The link is new. GA4 does not show data from before it was made.[^7]
- The request is still waiting for an Admin of the DV360 advertiser.[^7]
- **Enable Campaign Attribution** was turned off in the link's settings.[^7]

## A line item does not spend

Look at the line item's own warnings first. It will not run if its insertion order is inactive or past its end date, if it has no valid creative, or if it targets no active inventory source.[^9]

A less obvious cause is the [authorized sellers](doc:display-video-360/use/authorized-sellers) check. DV360 never bids on sellers missing from a publisher's ads.txt, and the setting can also exclude resellers and publishers with no file. For a deal, the **Targeting** section of the deal troubleshooter shows how many bid requests it filters out.[^8] Check it before you raise bids.
