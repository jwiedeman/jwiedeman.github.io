---
title: Track conversions
summary: Create a Floodlight activity, choose counter or sales and a counting method, install its snippet, and attach it to line items with post-click and post-view windows.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/2697097
  - https://support.google.com/displayvideo/answer/13681097
  - https://support.google.com/displayvideo/answer/2997485
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/campaignmanager/answer/14217426
order: 2
---

A **Floodlight activity** is one action you count, such as a purchase or a sign-up. It can also add visitors to a remarketing list. Activities belong to the advertiser's Floodlight configuration and are grouped into **activity groups**. The [base tag](doc:display-video-360/setup/install) must already be on every page.

If Floodlight is managed in Campaign Manager 360, create activities there (**Floodlight → Conversions**). The steps below are for advertisers with Floodlight in DV360.

## Create an activity

1. Open the advertiser, then **Resources → Floodlight**.
2. Click **New Floodlight Activity** and choose **Web**.
3. Name it, then choose the **Format**, **Type** and **Counting method** (below).
4. Decide whether it counts for **attribution**. If so, give it a category. With attribution off, the activity credits nothing.
5. Optionally tick **Remarketing** to build an audience, and choose custom variables.
6. Save, then open the **Code** tab for the snippet.

| Format | Use |
|---|---|
| Google tag | Websites. Recommended; works with other Google products |
| Iframe | Where the Google tag cannot be used, and in apps |
| Image | Where neither of the others works. No dynamic tags |

## Counting methods

| Type | Method | Counts |
|---|---|---|
| Counter | Standard | Every conversion |
| Counter | Unique | The first per user per day (midnight to midnight, US Eastern time) |
| Counter | Per session | One per user per session, as your site defines the session |
| Sales | Transactions | Every conversion, with revenue, one per order |
| Sales | Items sold | Every conversion, with revenue and the number of items |

Use a sales activity for anything with a value. Use Unique or Per session for leads, so that repeated form submissions do not inflate results.

## Count it on a line item

A line item counts only the activities you attach to it. On the line item's details, under **Conversion tracking**, select the activities and set two windows for each:

- **Post-click**: how many days after a click a conversion still counts.
- **Post-view**: the same after an impression without a click.

Both start at 0, which means within 24 hours; 1 means within 48 hours, and so on. Then choose which conversions count: all post-click and post-view, post-click only, or post-click plus a percentage of post-view. With Campaign Manager 360, the shorter of its window and DV360's applies. Changes count only from then on. More on windows in [attribution](doc:display-video-360/use/attribution).

A line item with several activities reports their sum. Attach only activities that mean the same thing, or a page view will be added to purchases.

## Avoid double counting

- Send a unique `transaction_id` with every sales event. It plays the role of `ord` in image tags.
- Do not install the same activity both in code and in Tag Manager.
- Disable activities you no longer use (**Action → Disabled & archived**) and remove their tags from the site. Disabled activities stop counting and stop filling remarketing lists.

## Enhanced conversions

Floodlight can send hashed customer data with conversions, like [enhanced conversions in Google Ads](doc:google-ads/setup/enhanced-conversions). It is turned on per Floodlight configuration in Campaign Manager 360, by accepting terms that cannot be withdrawn afterward. Google says DV360 can use the result only for YouTube and eligible Demand Gen inventory.
