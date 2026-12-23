---
title: "Deduplicate pixel and server events"
summary: "Put the same ID in the pixel's client_dedup_id and the Conversions API's event_id, and for purchases also the order number in transaction_id and order_id; Snap merges copies received within 48 hours."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
    quotes:
      - "that same event can be counted more than once in your reporting and your optimization signal can be weaker than it should be"
      - "the asset id in the CAPI endpoint URL should be the same Pixel ID that fired the Pixel SDK event"
      - "should match the event name passed to snaptr('track', ...)"
      - "send the same value on both sides, with the same casing, whitespace, and characters"
      - "the cross-channel dedup id pair takes precedence"
      - "the transaction / order id pair acts as a fallback"
      - "if Snap receives them within 48 hours of each other"
      - "The window runs from when Snap receives the first event, and it is the same for both identifier pairs"
      - "will cause those events to be collapsed together in reporting, leading to under-counting"
      - "Good sources for this id, in order of preference:"
      - "A freshly generated UUIDv4."
      - "Placeholder values may not be honored for deduplication."
      - "the Pixel SDK will auto-generate one client-side (prefixed with @-)"
      - "allow up to 24 hours for the change to be reflected before re-checking"
      - "Navigate to the event in question (e.g. SIGN_UP or PURCHASE) and open Diagnostics."
      - "Configure your MMP to forward your unique id as transaction_id"
      - "For non-PURCHASE app events, deduplication today is anchored on device identifiers"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/OfflineEvents
    quotes:
      - "ADD_CART\n1 second\nPAGE_VIEW\n1 second"
      - "Standard events (including PURCHASE)\n48 hours (2 days)"
order: 4
---

When the pixel and the [Conversions API](doc:snapchat-ads/setup/server-side) report the same conversion, Snap needs matching IDs to count it once. Without them, the event can be counted more than once in your reports, and Snap gets a weaker signal for optimization.[^1]

## What must match

For websites, the pixel, event name and event ID must agree. Purchases should also carry the order number as a second key:[^1]

| | Pixel | Conversions API |
|---|---|---|
| Pixel | The ID in `snaptr('init')` | The ID in the endpoint URL |
| Event name | `snaptr('track', 'SIGN_UP', ...)` | `"event_name": "SIGN_UP"` |
| Event ID | `client_dedup_id` | `event_id`, top level |
| Order number (purchases) | `transaction_id` | `order_id`, inside `custom_data` |

The values must be identical, including case and spaces.

```js
snaptr('track', 'PURCHASE', {
  client_dedup_id: '1001-2025-05',
  transaction_id: '1001-2025-05',
  price: '89.99',
  currency: 'USD'
});
```

The server then sends `"event_id": "1001-2025-05"` and `"order_id": "1001-2025-05"`. On purchases, the event ID pair wins; the order pair is the fallback when the event IDs do not match.[^1] This is Snap's documented example and was not run against a live pixel.

## Rules

All from Snap's deduplication guide:[^1]

- Snap must receive both copies within [[fact:snapchat-ads#dedup_window]] of each other. A purchase sent again days later may count twice.
- Use one ID per conversion. Reusing a session ID across several events collapses them into one.
- Good IDs, in Snap's order of preference: an order or transaction ID, a lead ID, then a fresh UUID. Create a UUID once and hand it to both sides.
- Placeholders are not IDs. Unfilled template text such as `{{order.order_number}}`, or values like `null` and `undefined`, may be ignored.
- If the pixel does not get `client_dedup_id`, it makes its own, starting `@-`, which your server cannot know.

Snap's offline guide gives a shorter window for two events: 1 second for `ADD_CART` and `PAGE_VIEW`, and 48 hours for the rest.[^2] The deduplication guide mentions no such exception. If your add-to-cart counts look doubled although the IDs match, compare when the two copies are sent.

## Apps

For app purchases the pair is the `transaction_id` your mobile measurement partner forwards and the `order_id` you send in `custom_data`, for the same Snap App ID. Other app events are matched mainly on device identifiers.[^1]

## Check it

In Events Manager, open the pixel, choose the event and open **Diagnostics**. After a fix, allow up to 24 hours before checking again.[^1]
