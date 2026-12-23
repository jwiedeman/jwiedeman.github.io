---
title: Attribution and windows
summary: DV360 credits Floodlight conversions to line items using an attribution model and post-click and post-view windows, all set per line item. Campaign Manager 360's windows cap them if you use it.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/2997485
    quotes:
      - "This value starts at zero days"
      - "conversions are counted using Floodlight activities associated with individual line items"
      - "A window of 0 counts events within 24 hours"
      - "Floodlight activities will be constrained to the shorter conversion window"
      - "It only affects how conversions are counted from that point onward"
      - "All post-view and post-click conversions Only post-click conversions All post-click conversions and a customizable percentage of post-view conversions"
  - url: https://support.google.com/campaignmanager/answer/2823400
    quotes:
      - "checks each Floodlight impression to determine whether the user saw or clicked on one of your ads within the specified conversion window"
      - "Floodlight counts a conversion as click-through if the user clicked on one of your ads within the conversion window for clicks, even though the conversion is also view-through"
      - "conversion data might vary across different platforms due to differing attribution models and tracking methodologies"
  - url: https://developers.google.com/doubleclick-advertisers/rest/v4/LookbackConfiguration
    quotes:
      - "If you enter 0, clicks will not be considered as triggering events for floodlight tracking"
      - "If you enter 0, impressions will not be considered as triggering events for floodlight tracking"
      - "Acceptable values are 0 to 90, inclusive"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/floodlightGroups
    quotes:
      - "Both clickDays and impressionDays are required. Acceptable values for both are 0 to 90, inclusive"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.lineItems
    quotes:
      - "The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive"
      - "The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive"
  - url: https://support.google.com/analytics/answer/10439659
    quotes:
      - "it uses the paid and organic channel last click attribution model. You can use those conversions for custom bidding in Display & Video 360"
      - "Display & Video 360 campaign and campaign data is imported to Analytics"
      - "The Enhanced Attribution option must be enabled for Display & Video 360 data to get reported in Google Analytics"
      - "If you have the Editor role for the Analytics property and the Admin role for the Display & Video 360 advertiser, you can complete the linking process"
      - "You can link a Google Analytics property to up to 200 advertisers (maximum of 20 at a time)"
      - "In Admin, under Product links, click Display & Video 360 links"
      - "Data backfill, or data generated before the linking process, will not be displayed in your reports"
  - url: https://support.google.com/displayvideo/answer/11969662
    quotes:
      - "This conversion data is only available in Display & Video 360 through custom bidding metrics reporting"
      - "There must be sufficient conversion data to inform your custom bidding strategy"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "conversions are attributed to the date of the last click, and data can take 24 - 48 hours to fully process"
  - url: https://support.google.com/displayvideo/answer/7409983
    quotes:
      - "If your advertiser has activated Floodlight Optimization for YouTube, reporting will default to the Engaged View attribution model"
      - "By default, you have a system created model called \"Floodlight Attribution Model\""
      - "You are limited to 5 models per advertiser (1 system Floodlight model, and 4 you create)"
      - "Floodlight Last interaction First interaction Linear Time decay Position-based"
      - "If your Display & Video 360 advertiser is linked to a Campaign Manager 360 advertiser, create an attribution model in Campaign Manager 360"
      - "Navigate to Advertiser > Resources > Floodlight group > Basic details > Attribution > Attribution models"
      - "Data-driven attribution models are only available as the primary attribution model if you manage Floodlight in Campaign Manager 360"
      - "The primary attribution model will be the default for all line items associated with the Floodlight"
      - "select the attribution model to use for conversion measurement"
      - "conversion tracking will be updated from that date forward. Bid optimization will update gradually over a 30-day period"
      - "the report will use the biddable conversion model by default"
      - "the report will be based on all Floodlight activities under the advertiser, not just those selected at the line item level"
      - "it's important to use the same attribution model in both platform reports"
order: 1
---

DV360 counts two kinds of conversion for a line item:

- **Post-click**: the person clicked an ad and later converted.
- **Post-view**: the person saw an ad and later converted without clicking.

If both a click and a view fall inside their windows, Floodlight counts the conversion once, as click-through.[^2]

## Two layers of windows

| Where | Range | What 0 means |
|---|---|---|
| Floodlight configuration in Campaign Manager 360 | 0 to [[fact:display-video-360#lookback_max]] each for clicks and views[^3] | That type is not counted at all[^3] |
| Floodlight group in DV360 | 0 to 90 days each[^4] | Google does not say |
| Line item, per Floodlight activity | 0 to 90 days each[^5] | Within 24 hours[^1] |

So 0 switches post-view off in Campaign Manager 360, but on a line item it still counts the first 24 hours. To leave post-view out on a line item, choose post-click only.

Line item windows start at 0. With Campaign Manager 360, the shorter of its window and the line item's applies. A changed window counts only from then on.[^1]

## Which ad gets the credit

Every advertiser starts with the **Floodlight Attribution Model**. You can add up to four others based on last interaction, first interaction, linear, time decay or position. Create them in Campaign Manager 360 if the advertiser is linked to it, otherwise under **Resources → Floodlight group → Basic details → Attribution**. Data-driven models can only be the primary model if Floodlight is managed in Campaign Manager 360.[^9]

The primary model is the default for every line item, in bidding as well as reports. You can pick another in a line item's **Conversion tracking** section. The new model counts from that day on, and bidding adjusts over 30 days.[^9]

A report uses the line items' own models and activities unless you choose a model in it. If you do, it covers all of the advertiser's Floodlight activities, not only the ones selected on the line items, so totals can jump. YouTube is an exception: with [Floodlight optimization](doc:display-video-360/setup/track-events#create-an-activity) on, its line items report on an Engaged View model by default.[^9]

## How much post-view to believe

Each line item chooses which conversions it counts:[^1]

1. All post-click and post-view conversions.
2. Post-click only.
3. Post-click plus a percentage of post-view.

Post-view counts include people who would have bought anyway, and a served ad may hardly have been noticed. A short post-view window, or only a fraction of post-view conversions, is the cautious choice. The help page on counting suggests no percentage. A holdout or lift test is the way to find one for your own ads.

## Bidding on GA4 conversions

Link a GA4 property to the advertiser at [[fact:display-video-360#ga4_link_path]]. GA4 then exports conversions to DV360 for custom bidding, credited by its paid and organic last-click model, and imports DV360 campaign data.[^6]

- **Access.** You need Editor on the property and Admin on the advertiser. Without the second, you can send a request to someone who has it.[^6]
- **Enhanced attribution** must be on, or DV360 data does not appear in GA4.[^6]
- **Limits.** One property links to up to 200 advertisers, 20 at a time. Data from before the link is not shown.[^6]
- **Where it shows.** In DV360, GA4 conversions appear only in custom bidding metrics reports, not as ordinary conversions. A custom bidding script also needs enough of them to work with.[^7]

## Why DV360 and other tools disagree

Google itself says conversion numbers vary between platforms because their models and methods differ.[^2] Campaign Manager 360 reports also use a different default model, so pick the same model in both before you compare them.[^9] Against GA4, three differences matter most:

- Floodlight checks whether the person saw or clicked one of your ads,[^2] so visits from email or organic search get no credit. GA4's model picks one last click among paid and organic channels.[^6]
- DV360 can count views. A last-click model cannot credit an ad nobody clicked.
- Conversions are dated by the last click, not the day of the sale, and take 24 to 48 hours to process.[^8] Recent days look low and then rise.

Compare trends over weeks, not daily totals.
