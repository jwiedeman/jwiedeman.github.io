---
title: Ecommerce
summary: Send Google's ecommerce events with an items array. The purchase event needs transaction_id, value, currency and items, and must be sent once per order.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "The items array can include up to 200 elements."
      - "Each item in the items array only requires item_id or item_name, though providing both is recommended."
      - "if not set, quantity defaults to 1"
      - "You can include up to 27 custom parameters in the items array"
      - "We recommend that you include item information in your refund event to see item-level refund metrics in Analytics."
      - "Select an item from a list View item details Add/remove a product from a shopping cart Initiate the checkout process Make purchases or refunds Apply promotions"
      - "send a view_item_list event including an items array parameter containing the displayed items"
      - "When a user subsequently views the cart, send the view_cart event"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - "If you set value then currency is required for revenue metrics to be computed accurately."
      - "3-letter ISO 4217 format"
      - "set price to the discounted unit price and specify the unit price discount in the discount parameter"
      - "The ID of the list in which the item was presented to the user."
      - "This event signifies a promotion was viewed from a list."
      - "This event signifies a promotion was selected from a list."
  - url: https://support.google.com/analytics/answer/12313109
    quotes:
      - "to deduplicate transactions from the same user"
      - "Google Analytics will deduplicate all purchase events that have transaction_id=\"\"."
      - "The same transaction ID shouldn't be used across different users."
  - url: https://support.google.com/analytics/answer/16391665
    quotes:
      - "Note: This feature is currently in beta."
      - "When an event with a new transaction ID is sent that Google Analytics has not seen collected via tag, it will be inserted into your property"
      - "If you use a custom or different event name for refunds instead of the standard refund event, those events will be subject to standard deduplication, and subsequent ones will be discarded."
      - "This means you can send multiple partial refunds for the same transaction ID over time"
      - "can't be retroactively updated, modified, or overwritten by subsequent uploads"
      - "You must be able to import at least one of the following identifiers along with a transaction_id and timestamp"
      - "One user-provided data (UPD) field: An email, phone number, or a combination"
      - "only events with a time stamp from the previous 2 calendar days, plus today will be collected and processed"
      - "Google Analytics can't associate the event with a standard online traffic source, thus attributing it to"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If the same ecommerce event is triggered twice with the same transaction ID, Google Analytics will only collect the first event and ignore the second event"
      - "even if you changed some of the values in the new event"
      - "Analytics will treat the event as a custom event rather than an ecommerce event"
      - "Using both options will double count certain events"
      - "your events must go after the Google tag rather than before the Google tag"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/item-scoped-ecommerce
    quotes:
      - "10 item-scoped custom dimensions for standard properties"
      - "you must create an item-scoped custom dimension"
  - url: https://developers.google.com/data-manager/api/reference
    quotes:
      - "Added support for sending any event with a transaction ID to both web and app data streams as an additional data source for your tag"
      - "This feature is limited to Google Analytics properties on an allowlist"
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "December 11, 2026 Multi-source event deduplication Support for multi-source event deduplication using transaction IDs is now available in Google Analytics."
      - "When you upload purchase events using data import or server-to-server solutions"
order: 6
---

If you can only do one thing, send `purchase`. It gives you revenue by channel. The rest of the events fill in the funnel before it.

## Purchase

Put this on the order confirmation page, below the Google tag.[^5] Replace the example values with the actual order data. The purchase and refund examples were checked locally with a mock `gtag` function. Neither was sent to a live GA4 property.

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

- **`value`** is the sum of price times quantity, excluding tax and shipping.[^2] Here, two $20 totes and a $20 mug give a value of $60. The customer pays $70.79 including $4.80 tax and $5.99 shipping. Compare the event with the merchandise subtotal when checking your implementation.
- **`currency`** is a three-letter ISO code. Without it, revenue is not calculated correctly.[^2]
- **`price`** is the price after discount. Put the amount taken off one unit in `discount`.[^2]
- **`items`** holds up to 200 products. Each needs `item_id` or `item_name`; send both. `quantity` defaults to 1.[^1]

## The other events

Google has an event for each step:[^1]

| Step | Event |
|---|---|
| Sees a product list, clicks a product | `view_item_list`, `select_item` |
| Opens a product | `view_item` |
| Saves or adds it | `add_to_wishlist`, `add_to_cart` |
| Views or edits the cart | `view_cart`, `remove_from_cart` |
| Checks out | `begin_checkout`, `add_shipping_info`, `add_payment_info` |
| Buys, gets money back | `purchase`, `refund` |
| Sees or clicks a promotion | `view_promotion`, `select_promotion`[^2] |

All of them take `items`. If a required parameter is missing, GA4 treats the event as a custom one, not an ecommerce one.[^5] Send `item_list_id` or `item_list_name` on list events to say which list the product was shown in.[^2] Use the same `item_id` from the first view to the refund, or product reports split into pieces. Parameters for each event are in [Events](doc:google-analytics/reference/events).

## Stop duplicate orders

Customers reload and bookmark confirmation pages. GA4 keeps the first `purchase` with a given `transaction_id` and drops the next, even if its values changed,[^5] but do not rely on that alone. Google's help page describes the check as covering orders from the same user.[^3]

- Have the server print the purchase script only the first time the page is shown.
- Never send an empty `transaction_id`. All purchases with an empty ID are treated as the same one, so most of your revenue disappears.[^3]
- Never reuse an ID for a different customer.[^3]
- The Google tag and Tag Manager together on one site double some events.[^5] See [Common problems](doc:google-analytics/troubleshoot/common-problems#everything-is-counted-twice).

When you query the BigQuery export, [check for repeated IDs and conflicting amounts](doc:google-analytics/use/query-bigquery#orders-without-duplicates) before summing revenue. Counting distinct IDs can give the right order count while a sum over the same raw rows still counts duplicate revenue.

## Refunds

Suppose the customer returns the mug and keeps both totes. Send this example only when the refund happens, separately from the purchase. The order ID stays the same. The item list contains only the mug.[^1][^4]

```javascript
gtag('event', 'refund', {
  transaction_id: 'T-10482',
  value: 20.00,
  currency: 'USD',
  items: [{ item_id: 'SKU-2', item_name: 'Enamel mug', price: 20.00, quantity: 1 }]
});
```

After this $20 refund, $40 of merchandise remains. If the customer later returns one tote, send a separate `refund` for one unit of `SKU-1` using the original order ID. The two refunds then total $40, leaving $20 of merchandise. Partial refunds can share the order's `transaction_id`, as long as the event is named exactly `refund`. Under any other name, GA4 discards the later ones as duplicates.[^4]

For refunds issued in a back office, see [Measurement Protocol](doc:google-analytics/setup/measurement-protocol). Include `items` so you can report refunds by product.[^1]

## Orders the tag missed

Blocked scripts and closed tabs lose some orders. GA4 can take a copy of your order log through **Admin → Data collection and modification → Data import** or a server, match on `transaction_id`, and add only the orders it has not seen. Google announced this on December 11, 2026,[^8] though its help page still labels it beta.[^4] If you plan to send orders through the Data Manager API, check that your property qualifies: that API's changelog limited the feature to an allowlist in May 2026, and we found no later entry that lifts the limit.[^7]

The limits matter:[^4]

- Only orders from today and the two calendar days before it are processed, so import daily.
- An order already recorded cannot be corrected.
- Every row needs an identifier: a client ID, user ID, Google click ID or contact details such as an email.
- Imported orders show up as `(unassigned imported)` in traffic reports, not under the channel that brought the buyer.

## Custom product fields

Add up to 27 of your own fields per item, such as `size`.[^1] To report on them, [register](doc:google-analytics/setup/custom-dimensions) them with item scope. The free version allows [[fact:google-analytics#item_dimensions]].[^6]
