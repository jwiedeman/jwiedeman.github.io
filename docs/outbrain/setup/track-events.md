---
title: Track conversions
summary: Create URL-based, event-based or codeless conversions in Amplify's Conversions tab; event-based ones call obApi('track', 'Event name', {...}) with orderValue, currency and orderId for sales.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
    quotes:
      - "URL-based conversions track each time a user lands on the URL that you specified"
      - "Amplify's logic checks that your entered URL is contained within the URL your user is visiting"
      - "It is recommended to not include https or HTTP"
      - "make sure the name of the conversion precisely matches"
      - "the time it takes from click to conversion"
      - "the dynamic value will be the one that will be reported"
      - "It is recommended to have 1 conversion to be marked as \"include in total\"."
      - "your converted audiences are pooling in the Audiences tab"
      - "The Tracking Status will remain as \"Pending\" until the action has been tested or a conversion has occurred."
      - "you will still need to install the Outbrain pixel in addition to the event-based code provided"
      - "this data helps our CBS optimization"
  - url: https://www.outbrain.com/help/advertisers/codeless-conversion/
    quotes:
      - "In the \"Conversion Setup\" screen, select \"Codeless\"."
      - "please make sure you remove it before implementing a new one via codeless conversions"
  - url: https://www.outbrain.com/help/advertisers/dynamic-values/
    quotes:
      - "look for the code obApi('track', 'PAGE_VIEW') in your OB pixel code and replace it with the below"
      - "orderValue: '4.99'"
      - "always need to send the actual value as eg. '4.99' and not '4,99'"
      - "in order to not deduplicate them and count only one of the conversions"
      - "To report your value in a currency other than US dollars, modify the 'currency' field."
      - "simply choose to add a Currency, Order ID and Order Value parameters"
  - url: https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
    quotes:
      - "be sure to keep the command type as 'track.'"
      - "This error will appear if you did not assign a currency to your order value."
  - url: https://www.outbrain.com/help/advertisers/what-are-outbrains-best-practices-for-naming-conversion-events/
    quotes:
      - "Outbrain does not support _ symbols in conversion event creation"
  - url: https://amplify.outbrain.com/cp/obtp.js
    quotes:
      - "Event name length cannot exceed 100 characters"
      - "\"JPY\",\"PHP\",\"CHF\"]"
      - "[A-Za-z0-9- ]*$"
  - url: https://www.outbrain.com/help/advertisers/how-do-i-use-account-settings-in-the-dashboard/
    quotes:
      - "Conversion Attribution Window: The maximum number of days between click and conversion"
  - url: https://www.outbrain.com/help/advertisers/which-bid-strategy-is-right-for-my-campaign-objectives/
    quotes:
      - "Target CPA and Target ROAS cannot be enabled without a conversion event implemented"
      - "Target ROAS' conversion must contain a conversion value"
      - "Conversion pixels with 40% CVR or more should not be selected for optimization"
order: 2
---

[Install the pixel](doc:outbrain/setup/install) first. Then create each conversion in Amplify under **Conversions → Create Conversion**.

## Choose a type

| Type | Counts when | Extra code |
|---|---|---|
| URL-based | A visitor lands on an address that contains your text[^1] | None |
| Event-based | Your page sends an event with the conversion's name[^1] | One call per event |
| Codeless | A visitor clicks a button you picked on your own site through Amplify[^2] | None |

Conversions can also come [from your server or a file](doc:outbrain/setup/server-side). If a button already sends an event, remove that code before you add a codeless conversion for it.[^2]

## Settings

| Setting | Notes[^1] |
|---|---|
| Category | Helps automatic bidding understand the goal |
| Name | Must match the name your code sends, exactly |
| URL | For URL-based conversions. Leave out `https://`, because Amplify looks for your text inside the visited address |
| Window | The longest time from click to conversion, in days[^7] |
| Value | A fixed value. A value sent by the page replaces it |
| Include in total conversions | Adds it to the total conversion, cost and return columns. Outbrain advises ticking it for one conversion only |
| Create an Audience Segment | Collects the people who converted, for retargeting |

The default window for new campaigns is in **Account Settings**.[^7]

Name events with letters, numbers, spaces and hyphens. Amplify does not support underscores,[^5] so `add_to_cart` copied from GA4 has to become something like `Add to cart`. The pixel also warns about names over 100 characters.[^6]

## Send an event

With the base pixel already on the page:[^1]

```html
<script>
  obApi('track', 'Purchase', {
    orderValue: '49.90',
    currency: 'USD',
    orderId: 'ORDER-12345'
  });
</script>
```

This follows Outbrain's example. We have not run it. Keep the first argument as `'track'`, since anything else is an error.[^4]

For a URL-based purchase, add the same object to the `obApi('track', 'PAGE_VIEW')` call in the base pixel on the confirmation page.[^3] In Google Tag Manager, fill the Currency, Order ID and Order Value fields of the Outbrain tag from variables.[^3]

| Field | Notes |
|---|---|
| `orderValue` | Use a dot for decimals.[^3] Needs a `currency`[^4] |
| `currency` | One of [[fact:outbrain#currencies]][^3] |
| `orderId` | Lets two quick orders from one person count as two. Without it, Outbrain may merge them[^3] |

Outbrain's help lists MYR as supported, but the pixel script we read on December 22, 2026 does not have it in its list.[^6] If you sell in ringgit, test that before you rely on it.

## Conversions for automatic bidding

Target CPA and Target ROAS need a working conversion, and for Target ROAS it must carry a value. Do not optimize toward an event that 40% or more of clicks reach, because it gives the system nothing to choose between.[^8]

A new conversion shows **Pending** until it is tested or fires for the first time.[^1] If it stays there, see [common problems](doc:outbrain/troubleshoot/common-problems).
