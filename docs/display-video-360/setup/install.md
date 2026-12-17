---
title: Install
summary: Put the Google tag with your Floodlight DC- ID on every page, then add Floodlight event snippets where conversions happen. If the advertiser uses Campaign Manager 360, take the tags from there.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/displayvideo/answer/2697097
  - https://support.google.com/displayvideo/answer/13681097
  - https://support.google.com/displayvideo/answer/6002740
  - https://support.google.com/displayvideo/answer/9188083
  - https://support.google.com/tagmanager/answer/17079602
order: 1
---

DV360 itself needs nothing on your site to run ads. To measure results, build audiences or bid on conversions, it needs **Floodlight**: one base tag on every page, and an event snippet for each action you count.

## 1. Find your Floodlight configuration

| Advertiser's ad server setting | Where Floodlight lives |
|---|---|
| Campaign Manager 360 and third-party ad servers | Campaign Manager 360, **Floodlight → Configuration**. Have its users give you the tags |
| Third-party ad servers only | DV360, [[fact:display-video-360#floodlight_path]] |

The configuration's ID, prefixed `DC-`, is your tag ID, for example `DC-1234567`.

## 2. Add the base tag

Use exactly one of these:

- **Google Tag Manager.** Add a Floodlight destination tag with the advertiser ID, fired on all pages, as described in [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag#connect-google-ads-floodlight-or-merchant-center). Then add Floodlight Counter or Floodlight Sales tags for each activity.
- **An existing Google tag** for GA4 or Google Ads. Add the `DC-` ID to it rather than a second snippet. Which products receive data depends on the IDs configured and each event's `send_to`, not on the ID in the script address.
- **Code.** The snippet is the same as Google Analytics', with your `DC-` ID. Its current and older forms are on [Google Analytics: install](doc:google-analytics/setup/install). DV360's own help still shows the older form with a `gtag('config', 'DC-...')` line; that still works, but Google has deprecated `config` for new snippets.

Do not pass order data or other dynamic values in the base tag. They belong in the event snippet.

## 3. Add event snippets

Each Floodlight activity has its own snippet on its **Code** tab. Put it after the base tag, in the `<head>` if possible, only on the pages where that action happens. The fields are listed in [Floodlight tag parameters](doc:display-video-360/reference/events), and choosing activities is covered in [track conversions](doc:display-video-360/setup/track-events).

Creating or changing an activity does not change your site. Export the tags (**Action → Export to CSV** in the Floodlight list) and have them installed.

## 4. Turn on enhanced attribution

Enhanced attribution makes DV360 add a `dclid` to landing page URLs, which the Google tag turns into a first-party cookie. Google switched it on automatically for most advertisers from September 30, 2024. Check it in the Floodlight configuration, in Campaign Manager 360 if Floodlight is managed there. Without it, click measurement depends on cookies on Google's own domains, which many browsers block as third-party cookies. See [click IDs](doc:display-video-360/reference/click-ids).

## Apps and AMP

The Google tag does not run in apps or on AMP pages. For apps, choose the iframe or image format when creating the activity; Google's help on mobile conversions covers the rest.

## Check it

Open the site with [Tag Assistant](https://tagassistant.google.com), confirm one Google tag with the `DC-` ID on every page, and complete a test conversion. In DV360, each activity's **Data Source** section shows whether tags and offline sources are healthy.
