---
title: Track events
summary: Send conversions with ttq.track, using a standard event name, a value and currency, the products involved, and an event_id if the Events API sends the same event.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/standard-events-parameters
  - https://ads.tiktok.com/help/article/how-to-adopt-tiktoks-updated-standard-events?lang=en
  - https://ads.tiktok.com/help/article/tiktok-pixel-helper-2.0
  - https://ads.tiktok.com/help/article/event-deduplication
  - https://ads.tiktok.com/help/article/get-started-pixel
  - https://github.com/tiktok/gtm-template-pixel
order: 2
---

There are two ways to add events: write `ttq.track` calls, or use **Event Builder** in Events Manager, which creates events from clicks and page URLs without code. Code is more reliable for purchases because it can read the real order value.

## The call

This example was not run against a live pixel. It follows the parameter names TikTok's own GTM template sends.

```js
ttq.track('Purchase', {
  contents: [
    { content_id: 'SKU-123', content_type: 'product', content_name: 'Tee shirt', quantity: 2, price: 12.5 }
  ],
  value: 25.00,
  currency: 'USD'
}, {
  event_id: 'ORDER-10001'   // same ID the server sends; see below
});
```

| Parameter | Rule |
|---|---|
| `value` | A number greater than 0. No currency symbols or commas |
| `currency` | ISO 4217 code such as `USD`. Send it whenever you send `value`, and the reverse |
| `contents` | List of products, each with `content_id`. Needed for catalog (video shopping) ads |
| `content_type` | `product` or `product_group` |
| `search_string` | The search term, on `Search` |
| `event_id` | Your unique ID for this occurrence; needed only for deduplication |

The full list of standard names is in [events](doc:tiktok-ads/reference/events). Pick the closest standard event rather than a custom one: TikTok lists, for each standard event, the campaign objectives (Sales, Lead) it can optimize for.

## When to fire

Fire `Purchase` once, on the confirmation page or when your code knows the order succeeded. If people can reload that page, guard against a second call, for example by storing the order ID in session storage.

## Pixel and server together

If the [Events API](doc:tiktok-ads/setup/server-side) sends the same event, both must carry the same event name and the same `event_id`. TikTok then keeps the first copy it receives and drops later matching copies within [[fact:tiktok-ads#dedup_window]]. The order ID is a good `event_id` for purchases. Events that only one channel sends need no ID.
