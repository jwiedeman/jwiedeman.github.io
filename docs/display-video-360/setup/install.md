---
title: Install
summary: Put the Google tag with your Floodlight DC- ID on every page, then add Floodlight event snippets where conversions happen. If the advertiser uses Campaign Manager 360, take the tags from there.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "ensure the Conversion Linker tag is set to fire on all pages"
      - "The global snippet is placed on all pages, and the event snippet is additionally placed on pages with events you're tracking"
      - "gtag('config', 'DC-1234567');"
      - "you don't need to add a second global snippet to your site"
      - "Which accounts receive data from the Google tag is determined by the config command and by using event snippets specific to each product with a send_to field"
      - "You should not dynamically pass data into the fields in the global snippet"
      - "It can be placed anywhere on the page after the global snippet, but we recommend also placing it within the <head> section"
      - "The Google tag is not intended to work in mobile apps"
      - "The Google tag doesn't support Accelerated Mobile Pages (AMP)"
      - "If you're using iframe or image tags instead of the Google tag, Google Marketing Platform is not able to observe all of your conversions"
      - "You can verify your setup using Google Tag Assistant to ensure tags are firing correctly"
      - "data can take 24 - 48 hours to fully process"
      - "Make sure you enable Enhanced attribution when setting up your Floodlight configuration"
  - url: https://support.google.com/displayvideo/answer/2697097
    quotes:
      - "Once you've saved, you can see a preview for the tag by clicking the Code tab from within the Floodlight activity"
      - "Creating or editing the Floodlight activity does not update the corresponding tags on your website"
      - "Click Action and select Export to CSV"
      - "If you choose iframe or Google tag, Tag Manager will use an iframe tag"
      - "Choose how to track your app: Firebase or third-party app analytics"
      - "add users to remarketing lists"
  - url: https://support.google.com/displayvideo/answer/13681097
    quotes:
      - "If you use Display & Video 360 with Campaign Manager 360, Floodlight should be managed within Campaign Manager 360"
      - "Navigate to Floodlight > Configuration to manage Floodlight basic details"
      - "Navigate to Resources > Floodlight group > Floodlight basic details"
      - "you can monitor the health of your online tags and offline data sources in the Data Source section of the activity's settings"
  - url: https://support.google.com/displayvideo/answer/6002740
    quotes:
      - "Creatives (including Display & Video 360-hosted creatives) and Floodlight activities can be managed directly in Display & Video 360"
      - "Creatives, Floodlight activities, and audiences will sync automatically from Campaign Manager 360"
  - url: https://support.google.com/displayvideo/answer/9188083
    quotes:
      - "On the landing page, the Google tag will read and track the DCLID"
      - "Make sure your floodlight activities are implemented either using the Google tag or Google Tag Manager using the Conversion Linker"
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "all new deployment snippets will be the same. Additionally, they will not have the gtag config command"
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "To add a Floodlight destination to your Google Tag Manager container"
      - "In Tag Manager, add the required Advertiser ID. In the Triggering section, it will default to \"Initialization - All Pages\""
  - url: https://support.google.com/displayvideo/answer/2997485
    quotes:
      - "you don't have to select a Floodlight activity to count conversions for a line item"
  - url: https://support.google.com/displayvideo/answer/15323539
    quotes:
      - "Enhanced attribution will be automatically enabled for most advertisers from September 30, 2024"
      - "increases accuracy and conversion volume of click based conversion attribution"
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "The gtag('config') command is deprecated"
      - "Your setup will continue working as it does today"
  - url: https://support.google.com/campaignmanager/answer/7554821
    quotes:
      - "If you're using gtag.js, you'll also need to include the additional config line"
      - "New installation snippets will instead use \"https://www.googletagmanager.com/gtm.js?id=DC-[floodlightConfigID]"
      - "Adding a destination using a Destination tag using the Google Tag Manager UI (recommended)"
      - "using the 'DC-[floodlightConfigID]' as the advertiser ID"
order: 1
---

DV360 can run ads without any code on your site.[^8] To count conversions or build audiences from your visitors, it needs **Floodlight**: one base tag on every page, and an event snippet for each action you count.[^1]

## 1. Find your Floodlight configuration

| Advertiser's [ad server setting](doc:display-video-360/admin/account-structure#choose-the-ad-server-when-you-create-an-advertiser) | Where Floodlight lives |
|---|---|
| Campaign Manager 360 and third-party ad servers | Campaign Manager 360, **Floodlight → Configuration**.[^3] Ask its users for the tags |
| Third-party ad servers only | DV360,[^4] [[fact:display-video-360#floodlight_path]][^3] |

The configuration ID with `DC-` in front is your tag ID, for example `DC-1234567`.[^1]

## 2. Add the base tag

Use one of these:

- **Google Tag Manager.** Add a Floodlight destination tag and enter the ID. By default it fires on all pages.[^7] The advertiser ID it asks for is the `DC-` ID.[^11] More on [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag#connect-google-ads-floodlight-or-merchant-center). Then add a Floodlight Counter or Floodlight Sales tag for each activity. A container with neither a destination tag nor a Google tag needs a **Conversion Linker** tag on all pages to store the click.[^1]
- **An existing Google tag** for GA4 or Google Ads. Add the `DC-` ID to it; a second snippet is not needed.[^1] Google recommends doing this with a Floodlight destination tag in Tag Manager. The older way is a second `config` line.[^11] The ID in the script's address does not decide who gets the data. That depends on the IDs configured and on each event's `send_to`.[^1]
- **Code.** The snippet has the same form as Google Analytics', with your `DC-` ID. See [Google Analytics: install](doc:google-analytics/setup/install).

DV360's help still shows a snippet with a `gtag('config', 'DC-...')` line.[^1] Google has deprecated that command, though sites that use it keep working.[^10] New snippets come without it.[^6] They load `gtm.js` with your `DC-` ID, and you then connect Floodlight with a destination tag in Tag Manager. If you keep the older `gtag.js` snippet, it needs the `config` line.[^11]

Do not pass order data or other changing values in the base tag. They belong in the event snippet.[^1]

## 3. Add event snippets

Each activity shows its own snippet on its **Code** tab.[^2] Put it after the base tag, in the `<head>` if possible, only on the pages where that action happens.[^1] The fields are listed in [Floodlight tag parameters](doc:display-video-360/reference/events). Choosing activities is covered in [track conversions](doc:display-video-360/setup/track-events).

Creating or editing an activity does not change your site. Tick the activities in the list, choose **Action → Export to CSV**, and have the tags installed again.[^2]

If activities are pushed from DV360 to Tag Manager, note that both the Google tag and iframe formats arrive there as iframe tags.[^2] Google warns that iframe and image tags miss some conversions.[^1]

## 4. Check enhanced attribution

Enhanced attribution adds a `dclid` to landing page URLs, which the Google tag reads.[^5] Google set September 30, 2024, as the date to switch it on for most advertisers, because it improves the accuracy and volume of click conversions.[^9] Make sure it is on.[^1] Where to find the switch is under [click IDs](doc:display-video-360/reference/click-ids#url-parameters).

## Apps and AMP

The Google tag does not work in mobile apps or on AMP pages.[^1] For an app, create a mobile app activity, which gets its events from Firebase or a third-party app analytics tool.[^2]

## Check it

Open the site with [Tag Assistant](https://tagassistant.google.com), confirm the `DC-` ID on every page, and complete a test conversion.[^1] The **Data Source** section of an activity's settings shows whether its tags and offline sources are healthy.[^3] Reports can take 24 to 48 hours to catch up.[^1]
