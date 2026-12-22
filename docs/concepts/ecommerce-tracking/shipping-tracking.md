---
title: "Shipping methods"
group: "Buying"
order: 3
summary: "How to record the delivery option and its cost in GA4, which belong to two different events, and how to see whether shipping costs you orders."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "Use the parameter shipping_tier to specify the user's delivery option, such as \"Ground\", \"Air\", or \"Next-day\"."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Shipping cost associated with a transaction."
      - "selected for delivery of the purchased item."
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "Populated by the shipping_tier event parameter."
      - "Shipping amount associated with a transaction. Populated by the shipping event parameter."
      - "Item revenue excludes tax and shipping values; tax & shipping values are specified at the event and not item level."
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "The add_shipping_info event logs an instance where a customer provides shipping or address details at checkout."
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_shipping_info_submitted
    quotes:
      - "event logs an instance where the customer chooses a shipping rate"
  - url: https://baymard.com/lists/cart-abandonment-rate
    quotes:
      - "40% Extra costs too high (shipping, tax, fees)"
      - "20% Delivery was too slow"
      - "12% I couldn't see / calculate total order cost up-front"
---

GA4 splits shipping in two. The delivery option goes in `shipping_tier` on `add_shipping_info`,[^1] and the amount charged goes in `shipping` on `purchase`.[^2] Send only those and you know what people chose and what they paid, but not which option the paid orders used.

## Send both, and repeat the option on the purchase

```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'add_shipping_info',
  ecommerce: {
    currency: 'USD',
    value: 48.00,
    shipping_tier: 'Express',
    items: [{ item_id: 'TOTE-01', item_name: 'Canvas tote', price: 24.00, quantity: 2 }]
  }
});

dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    transaction_id: 'T-10482',
    currency: 'USD',
    value: 48.00,
    shipping: 9.95,
    shipping_tier: 'Express',
    items: [{ item_id: 'TOTE-01', item_name: 'Canvas tote', price: 24.00, quantity: 2 }]
  }
});
```

Google does not list `shipping_tier` among the parameters of `purchase`. It does say that the **Shipping tier** dimension is filled from the event parameter of that name,[^3] so repeating it should let you split orders by option. We have not tested this in a live property, so check the first orders in a report before you rely on it.

Keep shipping out of `value`. Google defines that field as price times quantity, without shipping or tax,[^2] and an order total there makes free-delivery orders look smaller than they are. Item revenue never includes shipping, because the cost belongs to the order and not to a product.[^3]

## Fire when the choice is made

A checkout that preselects the cheapest option creates a question: did the customer choose it? Send the event when the shipping step is accepted, not each time an option is clicked, or one shopper comparing prices sends several.

Integrations differ here. Shopify's own `checkout_shipping_info_submitted` marks the choice of a rate.[^5] Google's Shopify app sends `add_shipping_info` when the customer gives shipping *or address* details,[^4] so it can arrive before any option is known.

## Name the options for reports

Carriers' names change and get translated. Map them to a few fixed labels before sending, such as `Standard`, `Express`, `Next-day` and `Pickup`. Leave prices, dates and carrier codes out of the label, or one option becomes dozens of rows.

Send `shipping: 0` for free delivery and do not leave the field out. A missing value could mean free or could mean broken, and you will want to know which. If a promotion made it free, put that in `coupon`, so a free order can be told from a cheap one.

## See whether shipping costs you orders

In Baymard's survey of US shoppers who abandoned a purchase, setting aside those who were only browsing, 40% named extra costs such as shipping, tax and fees, 20% slow delivery and 12% not being able to see the total cost up front.[^6] Your own data can test each one:

| Question | Compare |
|---|---|
| Is the price a shock? | Drop-off between `begin_checkout` and `add_shipping_info`, for carts above and below your free-delivery limit |
| Does the limit raise orders? | Order values just above and just below it, before and after a change |
| Is it too slow? | Completion rate by the fastest delivery date offered |
| Is it worth it? | Shipping charged against what the carrier billed, from your order system |

The last answer is not in analytics at all. GA4's shipping amount is what you sent it, normally the customer's charge, not your cost.

Do not send the delivery address. Country and region are enough for these questions, and a street or full postal code can be [personal data](doc:concepts/consent-and-privacy/pii-exposure).
