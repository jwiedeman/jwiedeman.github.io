---
title: Deduplicate pixel and server events
summary: Put the same ID in the pixel's client_dedup_id and the Conversions API's event_id, and for purchases also the order number in transaction_id and order_id; Snap merges copies received within 48 hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
  - https://developers.snap.com/api/marketing-api/Conversions-API/BestPractices
order: 4
---

When the pixel and the [Conversions API](doc:snapchat-ads/setup/server-side) report the same conversion, Snap needs matching IDs to count it once. Without them, reports and bidding both see double.

## What must match

| | Pixel | Conversions API |
|---|---|---|
| Pixel | The ID in `snaptr('init')` | The ID in the endpoint URL |
| Event name | `snaptr('track', 'SIGN_UP', ...)` | `"event_name": "SIGN_UP"` |
| Event ID | `client_dedup_id` | `event_id`, top level |
| Order (purchases) | `transaction_id` | `order_id`, inside `custom_data` |

The values must be identical strings, including case and spaces.

```js
snaptr('track', 'PURCHASE', {
  client_dedup_id: '1001-2025-05',
  transaction_id: '1001-2025-05',
  price: '89.99',
  currency: 'USD'
});
```

The server then sends `"event_id": "1001-2025-05"` and `"order_id": "1001-2025-05"`. On purchases, the event ID pair wins; the order pair is the fallback when the event IDs do not match. This is Snap's documented example and was not run against a live pixel.

## Rules

- Both copies must reach Snap within [[fact:snapchat-ads#dedup_window]] of the first. A purchase backfilled days later counts again.
- One ID per conversion. Reusing a session ID across several events collapses them into one.
- Good IDs, in Snap's order of preference: an order or transaction ID, a lead ID, then a fresh UUID shared between browser and server.
- Placeholders are not IDs. Unfilled template text such as `{{order.order_number}}`, or values like `null` and `undefined`, may be ignored or merge unrelated events.
- If the pixel does not get `client_dedup_id`, it makes its own, starting `@-`, which your server cannot know.

## Check it

Events Manager shows deduplication diagnostics per event. After fixing a tag, allow up to 24 hours before checking again.
