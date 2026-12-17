---
title: Track events
summary: Send Snap's predefined events with snaptr('track', 'EVENT_NAME', {...}), including price, currency, item IDs and a client_dedup_id, and use the five numbered custom events for anything else.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.tealium.com/client-side-tags/snap-pixel-tag/
  - https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
order: 2
---

The [base code](doc:snapchat-ads/setup/install) must already be on the page.

```js
snaptr('track', 'PURCHASE', {
  price: 89.99,
  currency: 'USD',
  transaction_id: 'ORDER-1001',
  client_dedup_id: 'ORDER-1001',
  item_ids: ['SKU-1', 'SKU-2'],
  number_items: 2
});
```

Event names are upper case with underscores. Call the event when the action happens: on the confirmation page for a purchase, inside the click handler for an add to cart. This follows Snap's documented examples and was not run against a live pixel.

Always set `client_dedup_id` if the [Conversions API](doc:snapchat-ads/setup/server-side) sends the same event. If you leave it out, the pixel makes up its own ID beginning `@-`, which your server can never match.

## Event parameters

| Parameter | Use |
|---|---|
| `price` | Value of the event. Needed for return on ad spend |
| `currency` | ISO 4217 code, such as `USD` |
| `transaction_id` | Order number on `PURCHASE`. A second key for [deduplication](doc:snapchat-ads/setup/deduplication) |
| `client_dedup_id` | The ID shared with the server copy |
| `item_ids` | Product IDs. Must match `id` in your catalog for dynamic ads |
| `item_category` | Category. For dynamic ads it must match `item_group_id` in the catalog |
| `number_items` | Item count |
| `search_string` | Search text on `SEARCH` |
| `sign_up_method` | How someone signed up, on `SIGN_UP` |
| `payment_info_available` | Whether payment details were on file |
| `success` | `1` for success, `0` for failure |
| `description` | Free text |

The full list of event names is in the [events reference](doc:snapchat-ads/reference/events). Dynamic ads need `PAGE_VIEW`, `VIEW_CONTENT`, `ADD_CART` and `PURCHASE` with `item_ids` or `item_category`.

## Custom events

For actions not on the list, Snap's documented event names include `CUSTOM_EVENT_1` to `CUSTOM_EVENT_5`. Record somewhere what each number means for your account, because nothing in Snap does.
