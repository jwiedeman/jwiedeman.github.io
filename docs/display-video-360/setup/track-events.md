---
title: Track conversions
summary: Create a Floodlight activity, choose counter or sales and a counting method, install its snippet, and attach it to line items with post-click and post-view windows.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/2697097
    quotes:
      - "A Floodlight activity is a snippet of HTML code that is used to track conversions, add users to remarketing lists, and pass information about sales transactions"
      - "Open an advertiser, then click Floodlight underneath Resources. Click New Floodlight Activity. Choose Web"
      - "Select a Format, Type, and Counting Method"
      - "All attribution will stop for the activity if you do not enable this"
      - "After enabling attribution, select a category for your Floodlight activity"
      - "(Optional) Select Remarketing to be able to use your Floodlight activity to automatically create and build an audience list"
      - "(Optional) Select one or more Custom variables"
      - "you can see a preview for the tag by clicking the Code tab"
      - "Use iframe tags if you're unable to adopt the Google tag"
      - "Use image tags if you're unable to adopt Google tags or iframe tags"
      - "Supports dynamic tags in Campaign Manager 360"
      - "Per session: Counts one conversion per user per session. You can define the length of a session for your site"
      - "Transactions: Counts all conversions, plus the total number of sales that take place and the total associated revenue"
      - "Items sold: Counts each conversion, plus the total number of items sold and the total associated revenue"
  - url: https://support.google.com/displayvideo/answer/13681097
    quotes:
      - "Navigate to Floodlight > Conversions to manage Floodlight conversions"
      - "Floodlight conversions must be enabled to measure conversions for YouTube & partners line items"
      - "Disabled & archived"
      - "prevents Floodlight from counting conversions, including that conversion data in reports, and creating remarketing lists. Remember to remove disabled Floodlight tags from the advertiser's website"
      - "Floodlight conversions must be enabled for remarketing to create first-party audience lists"
  - url: https://developers.google.com/doubleclick-advertisers/rest/v4/floodlightActivities
    quotes:
      - "Count the first conversion for each unique user during each 24-hour day, from midnight to midnight, Eastern Time"
  - url: https://support.google.com/displayvideo/answer/2997485
    quotes:
      - "This value starts at zero days"
      - "scroll to the Conversion tracking section on the Line item details tab"
      - "A window of 0 counts events within 24 hours, a window of 1 counts events within 48 hours"
      - "All post-click conversions and a customizable percentage of post-view conversions"
      - "It only affects how conversions are counted from that point onward"
      - "Floodlight activities will be constrained to the shorter conversion window"
      - "the number of conversions counted reflects the sum of all of the conversions counted by all of the Floodlight activities associated with the line item"
  - url: https://support.google.com/campaignmanager/answer/2823400
    quotes:
      - "Every: Counts every single conversion. This is recommended for purchases"
      - "One per user: Counts only the first conversion for each unique user during each 24-hour day. This is recommended for leads, sign-ups"
      - "If you use multiple data sources to count conversions (such as combining online tags and offline uploads), conversions are deduplicated using a unique transaction ID"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "ensure you aren't using both a direct script and an automated app integration, as this causes double-counting"
      - "Use this field to insert a unique numerical identifier for each transaction"
  - url: https://support.google.com/campaignmanager/answer/14217426
    quotes:
      - "If you are using Google Tag, check the \"Turn on enhanced conversions\" checkbox"
      - "Enhanced conversions sends hashed first party conversion data to your Floodlight tags"
      - "In Display & Video 360, enhanced conversions are only available for YouTube and eligible DemandGen inventory"
      - "Click on Floodlight > Configuration. Under \"Enhanced conversions\", select the checkbox below the compliance statement"
      - "Note that this checkbox can't be unchecked"
      - "you need to allow enhanced conversions for each Floodlight conversion you want to use"
      - "select the \"Add user-provided parameters to the tag preview\" checkbox"
      - "Campaign Manager 360 will generate an event snippet with a new user_data field"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.lineItems
    quotes:
      - "The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive"
      - "The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive"
  - url: https://support.google.com/displayvideo/answer/12863891
    quotes:
      - "eliminates the need to enable conversion tracking at the Floodlight activity level"
      - "Floodlight optimization and YouTube auto-tagging are required for Demand Gen line items"
      - "click Advertiser Settings > Basic details"
      - "check Use Floodlight data for conversion optimization on YouTube and Demand Gen line items"
  - url: https://support.google.com/displayvideo/answer/12123563
    quotes:
      - "In the Web tag settings section, toggle Dynamic tag to \"on.\""
      - "toggle YouTube-enabled Floodlight to \"on.\""
      - "YouTube-enabled Floodlight activities only support web Floodlight tags"
      - "Set the Format to Iframe tag or Google tag"
      - "This code needs to be added in Campaign Manager 360 to the Floodlight activity you want to use for YouTube conversion tracking"
order: 2
---

A **Floodlight activity** is one action you count, such as a purchase or a sign-up. It can also add visitors to a remarketing list.[^1] Google's newer help pages call it a Floodlight conversion.[^2] The [base tag](doc:display-video-360/setup/install) must already be on every page.

If Floodlight is managed in Campaign Manager 360, create activities there, under **Floodlight → Conversions**.[^2] The steps below are for advertisers with Floodlight in DV360.

## Create an activity

1. Open the advertiser and click **Floodlight** under **Resources**.[^1]
2. Click **New Floodlight Activity** and choose **Web**.
3. Name it, then choose the **Format**, **Type** and **Counting method** (below).
4. Decide whether to enable it for **attribution**. If you do not, it gets no attribution at all. If you do, choose a category.
5. Optionally select **Remarketing** to build an audience, and choose custom variables.
6. Save, then open the **Code** tab for the snippet.

| Format[^1] | Use |
|---|---|
| Google tag | Websites. Recommended |
| Iframe | Where the Google tag cannot be used |
| Image | Where neither of the others works. No dynamic tags |

YouTube and Demand Gen need one more step. Do one of these:

- **Floodlight optimization**, for the whole advertiser: **Advertiser Settings → Basic details → Use Floodlight data for conversion optimization on YouTube and Demand Gen line items**. Activities then need no YouTube setting of their own. Demand Gen requires it.[^9]
- **YouTube-enabled activities**, one at a time: switch on **Dynamic tag** in the Floodlight group's basic details, then **YouTube-enabled Floodlight** in each activity. This works for web tags only, and not for the image format. If Campaign Manager 360 manages Floodlight, a code from DV360 must also be pasted into the activity there.[^10]

## Counting methods

| Type | Method | Counts[^1] |
|---|---|---|
| Counter | Standard | Every conversion |
| Counter | Unique | The first per user per day, from midnight to midnight US Eastern Time[^3] |
| Counter | Per session | One per user per session, as your site defines the session |
| Sales | Transactions | Every conversion, with the number of sales and revenue |
| Sales | Items sold | Every conversion, with the number of items and revenue |

Use a sales activity for purchases, so that revenue is recorded. For leads and sign-ups, Google recommends counting one per user or one per session, so that repeated form submissions do not inflate results.[^5]

## Count it on a line item

A line item counts only the activities you select on it. In **Line item details → Conversion tracking**, select them and set two windows for each:[^4]

- **Post-click**: how many days after a click a conversion still counts.
- **Post-view**: the same after an ad was seen.

A window of 0 means within 24 hours, 1 means within 48 hours, and so on. Both start at 0, so lengthen them if people take more than a day to buy.[^4] The longest is 90 days.[^8] Changes count only from then on. With Campaign Manager 360, the shorter of its window and DV360's applies.[^4] Which conversions to count, and how much post-view to believe, is on [attribution](doc:display-video-360/use/attribution).

A line item with several activities reports their sum.[^4] Attach only activities that mean the same thing, or page views will be added to purchases.

## Avoid double counting

- Install each activity once. The same tag in code and in an app integration or Tag Manager counts twice.[^6]
- Send a unique `transaction_id` with every sale.[^6] Google uses it to remove duplicates between tags and offline uploads.[^5] It does not promise the same for one tag that fires twice, so also stop the tag from firing again when the confirmation page is reloaded.
- Set activities you no longer use to **Disabled & archived**. They stop counting and stop filling remarketing lists. Remove their tags from the site too.[^2]

## Enhanced conversions

Floodlight can send hashed customer data with conversions, like [enhanced conversions in Google Ads](doc:google-ads/setup/enhanced-conversions). In DV360 the result is available only for YouTube and eligible Demand Gen inventory.[^7]

It is turned on in Campaign Manager 360, in two places:[^7]

1. **Floodlight → Configuration → Enhanced conversions**: accept the terms, a box that cannot be unticked later. With the Google tag, also tick **Turn on enhanced conversions**.
2. Each activity that uses the Google tag: tick **Add user-provided parameters to the tag preview**, then install the new snippet, which has a `user_data` field.
