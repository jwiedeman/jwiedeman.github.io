---
title: Server-side and offline conversions
summary: Send conversions that happen away from the browser, such as closed deals and phone sales, by storing the click ID and importing through Data Manager or the Data Manager API.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/2998031
  - https://support.google.com/google-ads/answer/7014069
  - https://support.google.com/google-ads/answer/7012522
  - https://support.google.com/google-ads/answer/6386790
  - https://developers.google.com/data-manager/api/devguides/events/google-ads/offline
  - https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion
  - https://support.google.com/google-ads/answer/9888656
order: 5
---

Three different things get called server-side Google Ads tracking. They solve different problems.

| | Tagging server or gateway | Offline conversion import | Enhanced conversions for leads |
|---|---|---|---|
| What it does | Relays the browser tag through your own domain | Sends conversions you record later, keyed on the click ID | The same, keyed on hashed email or phone from the lead form |
| Use it for | Control over what reaches Google | Sales closed in a CRM, by phone or in store | Leads where the click ID was lost |
| Needs a browser tag | Yes | No, but needs the click ID captured on the site | Yes, on the form |

## Tagging server or gateway

A server-side Tag Manager container can run Google Ads Conversion Tracking and Remarketing tags, and needs a Conversion Linker tag of its own. The [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) is the lighter option: it only routes Google's requests through your domain. Neither works around refused consent. Setup is in [Google Tag Manager: server-side](doc:google-tag-manager/setup/server-side). With either, Google Ads tags encrypt enhanced conversion data before sending it.

## Offline conversion import

1. **Capture the click ID.** Add a hidden field to every form and a script on every page that reads `gclid` from the URL, keeps it for 90 days, and fills the field. Google's help gives an example script. Save the value in your CRM with the lead. It is case-sensitive; store it exactly. Also keep `gbraid` and `wbraid` where present; see [click IDs](doc:google-ads/reference/click-ids).
2. **Create an import conversion action** under [[fact:google-ads#conversions_path]], choosing an offline source. Wait [[fact:google-ads#upload_wait]] before the first upload to it.
3. **Send the conversions** with the click ID, conversion action, time, value and currency, and an order ID if you have one.
4. **Wait.** Google says data takes 24 to 48 hours to appear. Conversions from the last day before an import can be missed, so overlap each upload by a day.

### Ways to send

| Method | Notes |
|---|---|
| **Data manager** in Google Ads ([[fact:google-ads#data_manager_path]]) | Google's recommended route. Connects files (Sheets, SFTP, HTTPS, cloud storage), databases and CRMs such as Salesforce and HubSpot. Up to 100 connections per account |
| **Data Manager API** | Google's main API for this now. Sends `events.ingest` requests with hashed user data or click IDs; `validateOnly` tests a request without recording it |
| **Google Ads API** (`UploadClickConversions`) | Closed to new users from [[fact:google-ads#oci_api_cutoff]]. Developer tokens that already imported may continue while they migrate; Google has not published an end date |
| Third-party connectors such as Zapier | Convenient; check what they do with personal data |

How far back an import reaches depends on the source. Google says file sources look back 90 days on each run, and database and CRM sources 14 days. A conversion must also fall inside the action's click-through window to count.

## Avoid double counting

If the same sale is recorded by the tag and imported later, give both the same transaction ID. For Data Manager sources Google requires it, and the IDs must match exactly. Otherwise keep the imported action secondary, or import only the stages the tag cannot see, such as "qualified lead" and "converted lead".

## Upgrade leads to enhanced conversions for leads

Click IDs are lost when cookies are blocked, forms are on another domain or the CRM drops the field. Sending hashed email or phone with the import lets Google match the lead to the ad without a click ID. It shares the single [enhanced conversions](doc:google-ads/setup/enhanced-conversions) setting. For scheduled uploads you must hash email and phone with SHA-256 yourself.
