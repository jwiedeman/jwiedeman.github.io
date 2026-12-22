---
title: "Track events"
summary: "Send Snap's predefined events with snaptr('track', 'EVENT_NAME', {...}), including price, currency, item IDs and a client_dedup_id, and split them further with event tags and custom conversions."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
    quotes:
      - "snaptr('track', 'PURCHASE', {"
      - "client_dedup_id: '1001-2025-05',"
      - "transaction_id: '1001-2025-05',"
      - "If you don't pass client_dedup_id explicitly, the Pixel SDK will auto-generate one client-side (prefixed with @-)."
  - url: https://docs.tealium.com/client-side-tags/snap-pixel-tag/
    quotes:
      - "Item IDs must match the id field in the catalog that you upload."
      - "Category ID must match the item_group_id field in the catalog that you upload."
      - "Required for dynamic ads, and you must include item_ids or item_category event-specific parameters."
      - "Success. 1 represents yes, 0 represents no."
      - "ISO 4217 currency code"
      - "Price of the purchase"
      - "Sign up method (for example, Facebook, Email, X)."
  - url: https://github.com/Snapchat/snapchat-google-tag-manager/blob/main/template.tpl
    quotes:
      - "\"value\": \"CUSTOM_EVENT_1\""
      - "\"value\": \"CUSTOM_EVENT_5\""
      - "Optional short label for the selected event, such as qualified_lead."
      - "do not use URLs or user IDs"
      - "\"name\": \"number_items\""
      - "\"name\": \"search_string\""
      - "\"name\": \"payment_info_available\""
      - "should evaluate to \"1\" for true and \"0\" for false"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/custom-conversions
    quotes:
      - "by filtering standard Pixel or App events based on specific parameter values"
      - "Custom Conversion Rules should be created within Ads Manager first before sending events."
      - "EQUAL_TO is case-sensitive"
      - "now optimization (open beta)"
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

This extends Snap's documented purchase call[^1] and was not run against a live pixel. Call each event when the action happens: on the confirmation page for a purchase, inside the click handler for an add to cart.

Always set `client_dedup_id` if the [Conversions API](doc:snapchat-ads/setup/server-side) sends the same event. If you leave it out, the pixel makes up its own ID beginning `@-`,[^1] which your server can never match.

## Event parameters

These are the ones most sites need. The names are in Snap's Tag Manager template;[^3] the notes on use come from Tealium's guide to the pixel.[^2]

| Parameter | Use |
|---|---|
| `price` | Value of the event |
| `currency` | ISO 4217 code, such as `USD` |
| `transaction_id` | Order number on `PURCHASE`. A second key for [deduplication](doc:snapchat-ads/setup/deduplication) |
| `client_dedup_id` | The ID shared with the server copy |
| `item_ids` | Product IDs. Must match `id` in your catalog |
| `item_category` | Category. Must match `item_group_id` in your catalog |
| `number_items` | Item count |
| `search_string` | Search text, on `SEARCH` |
| `sign_up_method` | How someone signed up, on `SIGN_UP` |
| `payment_info_available`, `success` | `1` for yes, `0` for no |
| `event_tag` | Your own short label, such as `qualified_lead`. No web addresses or user IDs |

Dynamic ads need `PAGE_VIEW`, `VIEW_CONTENT`, `ADD_CART` and `PURCHASE`, each with `item_ids` or `item_category`.[^2] All event names are in the [events reference](doc:snapchat-ads/reference/events).

## Actions that are not on Snap's list

There are two ways to track something of your own.

**Custom conversions** filter a standard event by its parameters, for example `PURCHASE` where `price` is over 50, or `SIGN_UP` where `event_tag` is `qualified_lead`. They need no new code if you already send the parameter. Create the rule in Ads Manager before you send events. Exact matching is case-sensitive, so choose the case-insensitive option unless you control both sides. Optimizing delivery toward one is still an open beta.[^4]

**Numbered events**, `CUSTOM_EVENT_1` to `CUSTOM_EVENT_5`,[^3] suit an action that fits no standard event. There are only five and the names say nothing, so write down what each one means. Prefer a custom conversion when a standard event is close enough.
