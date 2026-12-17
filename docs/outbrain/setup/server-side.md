---
title: Server-to-server conversions
summary: Add OutbrainClickId={{ob_click_id}} to the campaign's tracking parameters, store the click ID, and send a GET to tr.outbrain.com/unifiedPixel with ob_click_id and the conversion name when the user converts.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/server2server-integrations/
  - https://www.outbrain.com/help/advertisers/dynamic-values/
  - https://www.outbrain.com/help/advertisers/conversion-tracking/
  - https://www.outbrain.com/help/advertisers/offline-conversions/
order: 3
---

Server-to-server (S2S) tracking reports conversions without the pixel. Outbrain adds a unique click ID to each ad click; your server keeps it and sends it back when the person converts. Measurement partners such as AppsFlyer, Adjust, Branch, Kochava, Singular and Voluum do this for you; this page covers a custom setup.

## 1. Create an event-based conversion

In Amplify, **Conversions → Create Conversion**, choose **Event-Based Conversion**, give it a unique name, set the window and value, and save. Ignore the code snippet Amplify shows. The name is case-sensitive and is what you will send.

## 2. Pass the click ID to your landing page

In the campaign's tracking box (**Track**), add:

```text
OutbrainClickId={{ob_click_id}}
```

Leave `{{ob_click_id}}` exactly as written; Outbrain replaces it per click. You may rename the left side if your system expects another name. Make sure redirects keep the parameter.

## 3. Store it

Save the value with the visitor's session, lead or order, so you can find it when the conversion happens, possibly days later.

## 4. Send the postback

Make a GET request:

```text
https://tr.outbrain.com/unifiedPixel?ob_click_id=CLICK_ID&name=CONVERSION_NAME&orderValue=49.90&currency=USD&orderId=ORDER-12345
```

| Parameter | Required | Notes |
|---|---|---|
| `ob_click_id` | Yes | The stored click ID. Key name is fixed |
| `name` | Yes | The conversion name in Amplify. Key name is fixed |
| `orderValue` | No | Decimal with a dot |
| `currency` | No | Supported codes: [[fact:outbrain#currencies]] |
| `orderId` | No | Your order ID |
| `timestamp` | No | When it happened, for example `2026-12-16 14:30:00`. Outbrain lists eight accepted formats |

Format from Outbrain's help centre; we have not sent one. The URL changed in September 2020; integrations built on the older format still work, according to Outbrain.

## Limits

- Only conversions from Outbrain clicks count. You cannot use S2S to send all your sales.
- Outbrain's support does not debug S2S integrations or investigate discrepancies in them.
- S2S does not build pixel audiences for retargeting.
- For app campaigns, Outbrain recommends separate campaigns for Android and iOS, set up through support.

## Imports

For conversions you know only later, such as qualified leads, Amplify can also import conversions from a CRM file, Google Analytics or Adobe Analytics.
