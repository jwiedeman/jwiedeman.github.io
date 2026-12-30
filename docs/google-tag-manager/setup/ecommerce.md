---
title: "Ecommerce"
summary: "Send product views, cart actions and purchases to GA4 with one tag, and avoid stale items and duplicate orders."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm&hl=en
    quotes:
      - "dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object."
      - "For Event Name use the built-in variable {{Event}}."
      - "Under More Settings > Ecommerce, select Send Ecommerce data."
      - "For Data Source select Data Layer."
      - "Each item in the items array only requires item_id or item_name, though providing both is recommended."
      - "Set currency at the event level when sending value (revenue) data."
      - "To ensure data populates properly in reports, follow the format in this document."
      - "The Send Ecommerce data option can be used as an alternative"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If the same ecommerce event is triggered twice with the same transaction ID, Google Analytics will only collect the first event and ignore the second event"
  - url: https://ppc.land/google-forces-sites-mixing-gtm-snippets-and-gtag-config-onto-gtag-js/
    quotes:
      - "Custom event triggers accept regular expressions when the \"use regex matching\" option is selected."
      - "including events that Google Tag Manager and Google tag emit automatically"
order: 6
---

Your shop pushes an `ecommerce` object with each event. One GA4 Event tag forwards them all.

Check first whether your shop platform or a plugin already sends GA4 ecommerce events. If so, do not add a second source.

## Push the data

The example assumes the data layer exists. It uses the same $109.97 test order as the [automated purchase check](doc:concepts/tracking/tag-validation#automate-the-purchase). We tested the push locally with an array in place of the container. We have not sent it to a live destination.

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

The `null` push clears the previous object.[^1] Without it GTM [merges](doc:google-tag-manager/setup/data-layer#values-persist-merge-and-go-stale) the new items into the old ones, and a purchase can carry products that were only viewed.

The same shape works for the other ecommerce events, such as `view_item`, `add_to_cart` and `begin_checkout`. Which event belongs to which step, and what `value` and `price` should contain, is in [GA4 ecommerce](doc:google-analytics/setup/ecommerce); all parameters are in the [event reference](doc:google-analytics/reference/events).

Every item needs `item_id` or `item_name`; send both. Always send `currency` with `value`, next to it and not only inside the items.[^1]

## Build the tag

1. Create a **Custom Event** trigger with **Use regex matching** on[^3] and this event name:

   ```text
   ^(view_item_list|select_item|view_item|add_to_wishlist|add_to_cart|remove_from_cart|view_cart|begin_checkout|add_shipping_info|add_payment_info|purchase|refund|view_promotion|select_promotion)$
   ```

2. Create a **Google Analytics: GA4 Event** tag. Event Name: `{{Event}}`.[^1]
3. Under **More Settings → Ecommerce**, tick **Send Ecommerce data** and choose **Data Layer**.[^1]
4. Attach the trigger and save the draft. Run the order checks below before publishing.

Do not shorten the pattern to `.*`. The tag would then send every data layer event to GA4, including GTM's own.[^3]

With the Data Layer option, the `ecommerce` object must follow GA4's format.[^1] If your site uses another shape, such as the old Universal Analytics `products` format, change the site, or leave the option off, convert the object in a variable, and add `items`, `value`, `currency` and `transaction_id` as event parameters by hand. Google offers both ways.[^1]

## Verify the order before publishing

Follow order `T-10045` through [Preview](doc:google-tag-manager/use/preview). If a number differs, find the first point where it changes.

| Check | Expected result for this order |
|---|---|
| Shop | Two pairs of headphones at $49.99 and one cable at $9.99 |
| Data layer | Two item rows, three units, `value` of 109.97 and `currency` of USD |
| Payment receipt | $124.76 including $8.80 tax and $5.99 shipping |
| Tag | One run on the purchase event, with the order ID from the shop |
| Destination | One purchase for $109.97 before tax and shipping, following the [GA4 value definition](doc:google-analytics/setup/ecommerce#purchase) |

If your shop pushes several ecommerce events without reloading the page, also test for stale items. On one page, trigger an event with two item rows, then one with a single row. If the second event still shows two rows in Preview, the clearing push is missing. The leftover is the second item of the earlier event, because the new first item overwrites the old one. A test that reloads the page in between cannot show this fault. Use a new transaction ID for every test order.

## Purchases need extra care

- **Reloads.** A confirmation page that pushes `purchase` each time it loads sends the order again on every refresh. GA4 keeps only the first event with a given transaction ID,[^2] but any other tag on that trigger has its own rules. Have the server render the push once per order, or remember the order ID in the browser.
- **`transaction_id`** must be present, not empty, and unique per order. What GA4 does with [empty and repeated IDs](doc:google-analytics/setup/ecommerce#stop-duplicate-orders) can cost you revenue data.
- **Lost returns.** Orders paid on another domain are missed when the buyer never comes back to your confirmation page. An event sent from your server does not depend on their return.
- **Reconcile.** Compare GA4 with the shop's own orders regularly. Expect a difference, because visitors who block tags or refuse consent are missing. Investigate when it changes suddenly.
