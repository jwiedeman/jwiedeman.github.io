---
title: "Ecommerce"
summary: "Send product views, cart actions and purchases to GA4 with one tag, and avoid stale items and duplicate orders."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/12313109
  - https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm
  - https://developers.google.com/tag-platform/tag-manager/datalayer
order: 6
---

Your shop pushes an `ecommerce` object with each event. One GA4 Event tag forwards them all.

Check first whether your shop platform or a plugin already sends GA4 ecommerce events. If so, do not add a second source.

## Push the data

```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    transaction_id: 'T-10045',
    value: 109.97,
    tax: 8.80,
    shipping: 5.99,
    currency: 'USD',
    items: [
      { item_id: 'SKU-12345', item_name: 'Wireless Headphones', price: 49.99, quantity: 2 },
      { item_id: 'SKU-67890', item_name: 'USB-C Cable', price: 9.99, quantity: 1 }
    ]
  }
});
```

The `null` push clears the previous object. Without it GTM [merges](doc:google-tag-manager/setup/data-layer) the new items into the old ones, and a purchase can carry products that were only viewed.

The same shape works for the other ecommerce events, such as `view_item`, `add_to_cart` and `begin_checkout`. Parameters for each are in the [GA4 event reference](doc:google-analytics/reference/events).

Every item needs `item_id` or `item_name`; send both. Always send `currency` with `value`. Prices are numbers, for one unit.

## Build the tag

1. Create a **Custom Event** trigger with **Use regex matching** on and this event name:

   ```text
   ^(view_item_list|select_item|view_item|add_to_cart|remove_from_cart|view_cart|begin_checkout|add_shipping_info|add_payment_info|purchase|refund|view_promotion|select_promotion)$
   ```

2. Create a **Google Analytics: GA4 Event** tag. Event Name: `{{Event}}`.
3. Under **More Settings → Ecommerce**, tick **Send Ecommerce data** and choose **Data Layer**.
4. Attach the trigger, preview a full test order, and publish.

With the Data Layer option, GTM reads the object named `ecommerce` in GA4's format. If your site uses another shape, such as the old Universal Analytics `products` format, change the site, or convert it in a variable and map `items`, `value`, `currency` and `transaction_id` as parameters by hand.

## Purchases need extra care

- **Reloads.** A confirmation page that pushes `purchase` each time it loads sends the order again on every refresh. GA4 removes repeats from the same user with the same transaction ID, but any other tag on that trigger has its own rules. Have the server render the push once per order, or remember the order ID in the browser.
- **`transaction_id`** must be present and unique per order. Never send an empty string: GA4 treats all purchases with an empty ID as duplicates of each other.
- **Lost returns.** Orders paid on another domain are missed when the buyer never comes back to your confirmation page. An event sent from your server does not depend on their return.
- **Reconcile.** Compare GA4 with the shop's own orders regularly. Expect a difference, because visitors who block tags or refuse consent are missing. Investigate when it changes suddenly.
