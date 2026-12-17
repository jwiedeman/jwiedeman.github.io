---
title: Track conversions
summary: Create URL-based or event-based conversions in Amplify's Conversions tab; event conversions call obApi('track', 'Event Name', {...}) with orderValue, currency and orderId for sales.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/conversion-tracking/
  - https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/dynamic-values/
  - https://www.outbrain.com/help/advertisers/codeless-conversion/
  - https://www.outbrain.com/help/advertisers/track-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
order: 2
---

Installing the pixel is half the job. A conversion exists only once you create it in Amplify: **Conversions → Create Conversion**.

## Ways to send conversions

| Method | Good for |
|---|---|
| Outbrain pixel, URL-based | Thank-you pages. No extra code |
| Outbrain pixel, event-based | Clicks, add-to-cart, purchases with values |
| Codeless conversion | Pick buttons on your site in Amplify, no code |
| [Server-to-server](doc:outbrain/setup/server-side) | Sites you cannot tag, app installs via a measurement partner, CRM outcomes |
| Imports | Conversions from Google Analytics, Adobe Analytics or a CRM file |

## Rule settings

| Setting | Notes |
|---|---|
| Category | Helps automatic bidding understand the goal |
| Name | Defaults to the category. For event, GTM, S2S or imported conversions it must match the name your code sends, exactly. Case-sensitive |
| URL | URL-based only. Matches if the visited address contains it, so leave out `https://` |
| Window | Time from click to conversion that still counts. Outbrain's articles do not state the allowed range |
| Value | A fixed value. A dynamic value sent by the page overrides it |
| Include in total conversions | Adds it to the Conversions, CPA and ROAS columns. Outbrain suggests including one main conversion |
| Create an Audience Segment | Builds a retargeting audience of people who converted |

A new rule shows **Pending** until it fires once.

## Send an event

Load the base pixel on the page first, then call:

```html
<script>
  obApi('track', 'Purchase', {
    orderValue: '49.90',
    currency: 'USD',
    orderId: 'ORDER-12345'
  });
</script>
```

Based on Outbrain's example; not run. `'Purchase'` stands for the exact name of your rule. Keep the command as `'track'`; anything else gives **Command Not Recognized**. Use a dot for decimals, never a comma.

For a URL-based purchase, add the same object to the base pixel's `obApi('track', 'PAGE_VIEW')` call on the confirmation page.

| Field | Notes |
|---|---|
| `orderValue` | Requires `currency`, or the Pixel Tracker shows **Order Value Without a Currency** |
| `currency` | One of [[fact:outbrain#currencies]]. Defaults to USD |
| `orderId` | Outbrain uses it so that two genuine orders from one person close together are both counted rather than merged |

In Google Tag Manager, set Currency, Order ID and Order Value on the Outbrain tag from GTM variables.

## Reporting

Conversion columns appear in the Campaigns view once the first conversion arrives, labeled **(Click)**, **(View)** or **(View & Click)**. Only conversions from Outbrain traffic are counted. Reports default to the click or view date; you can switch to the conversion date.
