---
title: Track events
summary: Fire twq('event') with the event ID from Events Manager when a conversion happens, adding value, currency, products, a conversion_id for deduplication and optional email or phone for matching.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.x.com/en/business-and-advertising/conversion-tracking-for-websites
  - https://docs.tealium.com/client-side-tags/x-pixel-tag/
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://docs.x.com/x-ads-api/measurement/web-conversions
order: 2
---

Unlike most pixels, X does not use event names in code. Each conversion is created in Events Manager first and gets an ID; the page sends that ID.

## The call

Not run by us. Parameter names are those X's Conversion API and the Tealium X Pixel integration document.

```js
twq('event', 'tw-xxxxx-yyyyy', {
  value: 25.00,
  currency: 'USD',
  conversion_id: 'ORDER-10001',          // deduplication key
  email_address: 'person@example.com',   // optional, for matching
  phone_number: '+15551234567',          // optional, E.164
  contents: [
    { content_id: 'SKU-123', content_name: 'Tee shirt', content_price: 12.5, num_items: 2 }
  ]
});
```

| Parameter | Use |
|---|---|
| `value`, `currency` | Order value and its ISO 4217 code |
| `conversion_id` | Your unique ID for this occurrence. Must match the Conversion API's `conversion_id` if both send it |
| `contents` | Products: `content_id`, `content_name`, `content_type`, `content_price`, `num_items`, `content_group_id` |
| `email_address`, `phone_number` | Matching identifiers |
| `twclid` | The click ID, if you have it stored |
| `search_string`, `description`, `status` | Search term, free text, sign-up or subscription status |

## Event types

X's docs do not publish one list of web event types that we could read. Its Google Tag Manager guide maps these common conversions: purchase, add to cart, checkout initiated, lead, sign up, search, content view, added payment info and page view. Events Manager shows the full set when you create an event.

## Event ID and conversion ID

They are easy to confuse:

- The **event ID** (`tw-xxxxx-yyyyy`) names the kind of conversion, such as "Purchase". It is the same for every purchase.
- The **conversion ID** names one occurrence, such as order 10001. It is what X uses to drop duplicates between the pixel and the server.

If you send the same conversion from browser and server, both must use the same event ID and the same conversion ID. See [Conversion API](doc:x-ads/setup/server-side#deduplication).
