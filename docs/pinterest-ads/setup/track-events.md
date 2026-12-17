---
title: Track events
summary: Send events with pintrk('track', 'checkout', {...}) after the base code, including value, currency, order quantity and an event_id; only value and quantity appear in conversion reports.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
order: 2
---

```js
pintrk('track', 'checkout', {
  value: 116.00,
  order_quantity: 2,
  currency: 'USD',
  event_id: 'ORDER-1001',
  line_items: [
    {product_id: '11', product_name: 'Pillows (Set of 2)', product_price: 48.00, product_quantity: 1},
    {product_id: '15', product_name: 'Pillows, Large (Set of 2)', product_price: 68.00, product_quantity: 1}
  ]
});
```

This follows Pinterest's documented example and was not run against a live tag. The [base code](doc:pinterest-ads/setup/install) must run first.

Place the call where the action is certain: in the head of the order confirmation page for a checkout, or inside the click or submit handler for actions on the page. Pinterest cannot split one event by URL; every page sending `pagevisit` rolls up into one page visit count.

Pinterest's tag guide writes event names in lower case in code (`checkout`, `addtocart`, `pagevisit`, `signup`) and in mixed case in its table (`Checkout`, `AddToCart`). The full list is in the [events reference](doc:pinterest-ads/reference/events).

## Event data

| Field | Notes |
|---|---|
| `value` | Number. Shown in conversion reports |
| `order_quantity` | Integer. Shown in conversion reports |
| `currency` | The tag guide lists `USD`, `GBP`, `CAD`, `EUR`, `AUD` and `NZD` |
| `event_id` | The ID shared with the server copy for [deduplication](doc:pinterest-ads/setup/deduplication) |
| `order_id` | Your order number |
| `line_items` | Array of products: `product_id`, `product_name`, `product_price`, `product_quantity`, `product_category`, `product_brand`, `product_variant`, `product_variant_id` |
| `search_query` | Search text |
| `lead_type` | Kind of lead, such as `Newsletter` |
| `video_title` | For `watchvideo` |
| `promo_code` | Promotion used |

Only `value` and `order_quantity` reach conversion reporting. The other fields are used for audiences and catalog ads. Pass real values from the page; hard-coded amounts make every order look the same.

## Image-only events

Each event can also be sent as an image, which is what the `<noscript>` part does:

```
https://ct.pinterest.com/v3/?tid=YOUR_TAG_ID&event=checkout&ed[value]=10.00&ed[order_quantity]=2&noscript=1
```

Do not put spaces in the address. Pinterest recommends sending both the script and the image; the image alone works without the base code but targets less well.

## Custom events

Any other name is a custom event: letters, digits, `_` and `-`, up to 100 characters, case-insensitive. Pinterest allows [[fact:pinterest-ads#custom_event_limit]] and asks you to map each to a standard event in Ads Manager.
