---
title: Ecommerce
summary: Send Google's ecommerce events with an items array. The purchase event needs transaction_id, value, currency and items, and must be sent once per order.
status: reviewed
checked: 2026-12-16
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "The items array can include up to 200 elements."
      - "Each item in the items array only requires item_id or item_name, though providing both is recommended."
      - "if not set, quantity defaults to 1"
      - "You can include up to 27 custom parameters in the items array"
      - "We recommend that you include item information in your refund event to see item-level refund metrics in Analytics."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - "If you set value then currency is required for revenue metrics to be computed accurately."
      - "If a discount applies to the item, set price to the discounted unit price"
  - https://support.google.com/analytics/answer/12313109
  - https://support.google.com/analytics/answer/16391665
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If the same ecommerce event is triggered twice with the same transaction ID, Google Analytics will only collect the first event and ignore the second event"
      - "Analytics will treat the event as a custom event rather than an ecommerce event"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/item-scoped-ecommerce
    quotes:
      - "10 item-scoped custom dimensions for standard properties"
  - url: https://developers.google.com/data-manager/api/reference
    quotes:
      - "Added support for sending any event with a transaction ID to both web and app data streams as an additional data source for your tag"
      - "This feature is limited to Google Analytics properties on an allowlist"
order: 6
---

If you can only do one thing, send `purchase`. It gives you revenue by channel. The rest of the events fill in the funnel before it.

## Purchase

Put this on the order confirmation page, with values filled in by your server:

```html
<script>
  gtag('event', 'purchase', {
    transaction_id: 'T-10482',
    value: 60.00,
    currency: 'USD',
    tax: 4.80,
    shipping: 5.99,
    coupon: 'SPRING10',
    items: [
      { item_id: 'SKU-1', item_name: 'Canvas tote', item_brand: 'Example', item_category: 'Bags', item_variant: 'Navy', price: 20.00, quantity: 2 },
      { item_id: 'SKU-2', item_name: 'Enamel mug', item_category: 'Kitchen', price: 20.00, quantity: 1 }
    ]
  });
</script>
```

- **`value`** is the sum of price times quantity. Google's definition leaves out tax and shipping.[^2] Whatever you choose, use the same rule in Google Ads, or the two will never match.
- **`currency`** is a three-letter code. Without it, revenue is not calculated correctly.[^2]
- **`price`** is the price after discount. Put the amount taken off one unit in `discount`.[^2]
- **`items`** holds up to 200 products. Each needs `item_id` or `item_name`; send both. `quantity` defaults to 1.[^1]

## The other events

| Step | Event |
|---|---|
| Sees a product list, clicks a product | `view_item_list`, `select_item` |
| Opens a product | `view_item` |
| Saves or adds it | `add_to_wishlist`, `add_to_cart` |
| Views or edits the cart | `view_cart`, `remove_from_cart` |
| Checks out | `begin_checkout`, `add_shipping_info`, `add_payment_info` |
| Buys, gets money back | `purchase`, `refund` |
| Sees or clicks a promotion | `view_promotion`, `select_promotion` |

All of them take `items`. If a required parameter is missing, GA4 treats the event as a custom one, not an ecommerce one.[^5] Send `item_list_id` or `item_list_name` on list events to see which list sells. Use the same `item_id` from the first view to the refund, or product reports split into pieces. Parameters for each event are in [Events](doc:google-analytics/reference/events).

## Stop duplicate orders

Customers reload and bookmark confirmation pages. GA4 keeps the first `purchase` with a given `transaction_id` and drops the next, even if its values changed,[^5] but do not rely on that alone. Google's help page describes the check as working per user.[^3]

- Have the server print the purchase script only the first time the page is shown.
- Never send an empty `transaction_id`. All purchases with an empty ID are treated as the same one, so most of your revenue disappears.[^3]
- Never reuse an ID for a different customer.
- Two copies of the tag are a common cause of doubles. See [Common problems](doc:google-analytics/troubleshoot/common-problems#everything-is-counted-twice).

When you query the [BigQuery export](doc:google-analytics/setup/bigquery-export), count distinct `transaction_id` values instead of purchase events.

## Refunds

```javascript
gtag('event', 'refund', {
  transaction_id: 'T-10482',
  value: 20.00,
  currency: 'USD',
  items: [{ item_id: 'SKU-2', item_name: 'Enamel mug', price: 20.00, quantity: 1 }]
});
```

Refunds usually happen in a back office, so most are sent by the [Measurement Protocol](doc:google-analytics/setup/measurement-protocol). Include `items`, or product-level refunds stay empty.[^1] Partial refunds can reuse the order's `transaction_id` as often as needed.

## Orders the tag missed

Blocked scripts and closed tabs lose some orders. GA4 can take a copy of your order log through **Data import** or a server, match on `transaction_id`, and add only the orders it has not seen. Google's help page still labels this beta.[^4] The Data Manager API can also supply orders alongside the tag, but only for properties Google has put on an allowlist.[^7] Two limits matter: an order already recorded cannot be corrected, and every row needs an identifier such as a client ID, user ID, Google click ID or hashed contact details.

## Custom product fields

Add up to 27 of your own fields per item, such as `size`.[^1] To report on them, [register](doc:google-analytics/setup/custom-dimensions) them with item scope; the free version allows [[fact:google-analytics#item_dimensions]].[^6]
