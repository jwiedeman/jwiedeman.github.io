---
title: Meta Ads on Shopify
summary: Connect the Meta pixel through the Facebook & Instagram channel, choose a data sharing level that includes the Conversions API, and remove every other copy of the pixel.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-pixel
  - https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/code
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
  - https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
  - https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/dynamic-product-audiences
  - https://developers.facebook.com/documentation/meta-pixel/reference
---

Use the **Facebook & Instagram** sales channel, on every plan. It is free, it covers checkout, and it can send purchases from Shopify's servers as well as from the browser. Pasting the [pixel](doc:meta-ads/setup/install) into the theme misses checkout and purchases.

## Connect it

1. Install **Facebook & Instagram** and connect your Meta business account.
2. Go to **Sales channels → Facebook & Instagram → Settings** and open the data sharing settings.
3. Turn on customer data sharing and choose a level.
4. Connect your pixel and confirm.
5. [Remove every other copy](#events-counted-twice).

| Level | Browser pixel | Purchase from Shopify's servers | Sends name, email, phone and location |
|---|---|---|---|
| Standard | Yes | No | No |
| Enhanced | Yes | Yes | Yes |
| Maximum | Yes | Yes | Yes |

Standard loses every buyer with an ad blocker. Enhanced and Maximum recover them but share personal details with Meta, so your privacy policy has to say so. Shopify describes Maximum only as including Meta's latest advertising technology; it does not list what it adds to Enhanced.

## What it sends

`PageView`, `ViewContent`, `Search`, `AddToCart`, `InitiateCheckout`, `AddPaymentInfo` and `Purchase`.

Shopify's description of the server connection mentions the **purchase only**. The other events depend on the browser, so expect them to be under-counted compared with purchases. Leads, sign-ups and anything else are not included. To add them, use a separate pixel that sends **only** those events.

## Events counted twice

The channel does not remove older pixels. Check:

1. **Theme code.** Search `layout/theme.liquid` for `fbevents.js` and `fbq(`.
2. **[[fact:shopify#customer_events_path]] → Custom pixels.** If you once entered a pixel ID in **Online Store → Preferences**, Shopify turned it into a custom pixel. It has an icon saying it was created to replace the removed integration. Disconnect it.
3. **Google Tag Manager** and other marketing apps.

Meta removes duplicates between one browser event and one server event when they share an event name and event ID. It does not promise to remove two **browser** events. So a second pixel really does double your purchases, and adding the channel's server events does not.

## Values that do not match

- **Meta's purchase value is higher than GA4's.** The channel sends the order total with tax and duties. The Google & YouTube app sends items minus discounts. Both are correct; a return on ad spend from one cannot be compared with the other.
- **`AddToCart` can be too low** in a custom pixel copied from Shopify's help page. The example sends the price of one unit, whatever the quantity. Use `event.data.cartLine.cost.totalAmount.amount`.

## Product IDs and catalog ads

Catalog ads work only when the IDs in pixel events match the IDs in the Meta catalog. Shopify has two candidates, the product ID and the variant ID.

- Meta wants `content_type: 'product'` with the ID of the exact item for `AddToCart` and `Purchase`.
- `product_group` goes with the ID shared by all variants.

Shopify does not publish which one the channel sends, and store owners report both. Do not guess. Open one event in Meta's Test Events, compare `content_ids` with an item in Commerce Manager, and watch the catalog's match rate.

Writing your own pixel? Shopify's example sends `Purchase` **without** `content_ids`, which catalog ads require. Add them:

```js
analytics.subscribe('checkout_completed', (event) => {
  const c = event.data.checkout;
  fbq('track', 'Purchase', {
    content_type: 'product',
    content_ids: c.lineItems.map((line) => String(line.variant?.id)),
    value: c.totalPrice?.amount,
    currency: c.currencyCode,
  }, { eventID: event.id });
});
```

This goes in a custom pixel that has already loaded Meta's library. The `eventID` only helps if your own server sends the same ID.

## What the sandbox stops

In a custom pixel, Meta's library cannot read form fields, so automatic matching on email and phone finds nothing. It also cannot see button clicks. You have to pass that data yourself. See [the sandbox](doc:shopify/setup/add-scripts#what-the-sandbox-breaks).

## When events stop for no reason

Shopify can pause data to a marketing pixel that it thinks is not bringing in traffic. This setting, **Optimized**, is on by default, and a store that paused its ads may meet it. Open the pixel in **[[fact:shopify#customer_events_path]]**, check its activity log, and choose **Always on** if you want data without breaks.

## Consent

The channel's pixel follows [Shopify's privacy settings](doc:shopify/setup/consent). Events from Shopify's servers follow them too: the Conversions API gets around ad blockers, not around a refusal. In consent regions, fewer purchases in Meta than in Shopify is the expected result.
