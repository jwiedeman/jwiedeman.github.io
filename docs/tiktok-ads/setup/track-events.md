---
title: Track events
summary: Send conversions with ttq.track, using a standard event name, a value and currency, the products involved, and an event_id if your server sends the same event.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/custom-events
    quotes:
      - 'ttq.track(''ShipOrder'', { contents: [ { content_id: ''301'', content_type: ''product'', content_name: ''dress'', quantity: 1, price: 8.00 }'
      - 'The parameters you can include under the event are the same as those provided for standard events.'
      - 'they are not applicable for campaign optimization'
  - url: https://ads.tiktok.com/help/article/how-to-set-up-events-and-parameters
    quotes:
      - 'Button Clicks: Measure when a specific button or element is clicked.'
      - 'URL Visits: Measure when a URL with a specified keyword is visited.'
  - url: https://github.com/tiktok/gtm-template-pixel/blob/main/template.js
    quotes:
      - 'callInWindow("ttq.track", ttEvent, parameters, { event_id: data.event_id });'
      - '''purchase'': ''CompletePayment'''
      - 'var currency = "USD"; // default value'
      - 'errors.push("ttq not found");'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'It can only include numbers greater than or equal to zero (e.g. 9.99). Do not include currency symbols, special characters, letters, or commas.'
      - 'Content type must be either "product", "product_group", "destination", "hotel", "flight" or "vehicle".'
      - 'This is required for Video Shopping Ads (VSA).'
      - 'Events shared are missing a ''currency'' parameter. This impacts our ability to receive the value amount correctly'
  - url: https://ads.tiktok.com/help/article/standard-events-parameters
    quotes:
      - 'TikTok recommends using this event when placing an order and making a purchase are the same.'
      - 'search_string ''Search'''
  - url: https://ads.tiktok.com/help/article/event-deduplication
    quotes:
      - 'We merge or deduplicate events shared by the Pixel and Events API with the identical event and event_id parameters'
      - 'Deduplication is not required if you share different events separately between the Pixel and the Events API'
  - url: https://github.com/tiktok/gtm-template-pixel
    quotes:
      - 'The template recognizes Google Analytics 4 (GA4) standard events and schema, and will convert those to TikTok events and fires the Pixel events.'
order: 2
---

You can write `ttq.track` calls, or use **Event Builder** in Events Manager, which makes events from button clicks and page addresses without code.[^2] Use code for purchases. It reads the order value from your own data, not from the text on the page.

## The call

This example was not run against a live pixel. Its shape follows TikTok's own examples[^1] and its Google Tag Manager template.[^3]

```js
ttq.track('Purchase', {
  contents: [
    { content_id: 'SKU-123', content_type: 'product', content_name: 'Tee shirt', quantity: 2, price: 12.5 }
  ],
  value: 25.00,
  currency: 'USD'
}, {
  event_id: 'ORDER-10001'   // same ID the server sends
});
```

The pixel checks most of these itself and complains in the browser console:[^4]

| Parameter | Rule |
|---|---|
| `value` | A number, zero or more. No currency symbols, letters or commas |
| `currency` | A supported code such as `USD`. Without it TikTok cannot read the value properly |
| `content_id` | Required for Video Shopping Ads. Use the IDs in your catalog |
| `content_type` | `product` or `product_group` for shops. Travel and car advertisers also have `destination`, `hotel`, `flight` and `vehicle` |

`Search` also takes `search_string`.[^5]

Pick the closest name from the [standard events](doc:tiktok-ads/reference/events). TikTok reports custom events and can build audiences from them, but campaigns cannot optimize for them.[^1]

## When to fire

Fire `Purchase` once, when your code knows the order succeeded. If people can reload the confirmation page, guard against a second call, for example by storing the order ID in session storage. An `event_id` helps too, because TikTok [drops repeats](doc:tiktok-ads/setup/server-side#deduplication) with the same name and ID.

## Through Google Tag Manager

TikTok's template can read a GA4 data layer and turn its events into TikTok ones.[^7] Three things in its code catch people out:[^3]

- It fails if the base code has not run first. The template looks for `ttq` and stops if it is missing.
- In data layer mode the currency starts as `USD`. If your data layer has no `currency`, a sale of 100 euros is reported as 100 dollars.
- It turns GA4's `purchase` into the older name `CompletePayment`, not `Purchase`.

## Pixel and server together

If the [Events API](doc:tiktok-ads/setup/server-side) sends the same event, both copies need the identical event name and `event_id`.[^6] The order number works well for purchases. Watch the old names here: use `Purchase` on both sides or `CompletePayment` on both sides. Events that only one side sends need no ID.[^6]
